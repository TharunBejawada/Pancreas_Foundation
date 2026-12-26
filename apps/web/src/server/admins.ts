import "server-only";

import { randomInt } from "node:crypto";
import {
  AdminAddUserToGroupCommand,
  AdminCreateUserCommand,
  AdminDeleteUserCommand,
  AdminDisableUserCommand,
  AdminEnableUserCommand,
  AdminListGroupsForUserCommand,
  AdminSetUserPasswordCommand,
  AdminUserGlobalSignOutCommand,
  ListUsersInGroupCommand,
  type UserType,
} from "@aws-sdk/client-cognito-identity-provider";
import { ADMIN_ROLES, type AdminRole } from "@pancreas/shared";
import { authConfig, cognito } from "./auth/config";

export type AdminUser = { id: string; email: string; role: AdminRole; enabled: boolean; pending: boolean };

/** A one-time password that satisfies the pool policy, without look-alike characters. */
export function temporaryPassword() {
  const sets = ["abcdefghjkmnpqrstuvwxyz", "ABCDEFGHJKLMNPQRSTUVWXYZ", "23456789", "!@#$%*?-"];
  const chars = sets.map((set) => set[randomInt(set.length)]);
  const all = sets.join("");
  while (chars.length < 16) chars.push(all[randomInt(all.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

const attribute = (user: UserType, name: string) => user.Attributes?.find((a) => a.Name === name)?.Value ?? "";

export async function listAdmins(): Promise<AdminUser[]> {
  const { userPoolId } = authConfig();
  const admins: AdminUser[] = [];
  for (const role of ADMIN_ROLES) {
    let token: string | undefined;
    do {
      const page = await cognito().send(new ListUsersInGroupCommand({ UserPoolId: userPoolId, GroupName: role, NextToken: token }));
      for (const user of page.Users ?? []) {
        admins.push({
          id: user.Username!,
          email: attribute(user, "email"),
          role,
          enabled: user.Enabled ?? false,
          pending: user.UserStatus === "FORCE_CHANGE_PASSWORD",
        });
      }
      token = page.NextToken;
    } while (token);
  }
  return admins;
}

export async function createAdmin(email: string) {
  const { userPoolId } = authConfig();
  const password = temporaryPassword();
  const created = await cognito().send(
    new AdminCreateUserCommand({
      UserPoolId: userPoolId,
      Username: email,
      TemporaryPassword: password,
      MessageAction: "SUPPRESS",
      UserAttributes: [
        { Name: "email", Value: email },
        { Name: "email_verified", Value: "true" },
      ],
    }),
  );
  await cognito().send(new AdminAddUserToGroupCommand({ UserPoolId: userPoolId, Username: created.User!.Username!, GroupName: "admin" }));
  return password;
}

/** Superadmins are managed only from the seeding script, never through the web. */
async function assertPlainAdmin(id: string) {
  const { userPoolId } = authConfig();
  const response = await cognito().send(new AdminListGroupsForUserCommand({ UserPoolId: userPoolId, Username: id }));
  const groups = (response.Groups ?? []).map((group) => group.GroupName);
  if (groups.includes("superadmin") || !groups.includes("admin")) throw new ProtectedUser();
}

export class ProtectedUser extends Error {
  name = "ProtectedUser";
}

export async function updateAdmin(id: string, action: "disable" | "enable" | "reset-password") {
  await assertPlainAdmin(id);
  const input = { UserPoolId: authConfig().userPoolId, Username: id };
  if (action === "enable") {
    await cognito().send(new AdminEnableUserCommand(input));
    return {};
  }
  if (action === "disable") {
    await cognito().send(new AdminDisableUserCommand(input));
    await cognito().send(new AdminUserGlobalSignOutCommand(input));
    return {};
  }
  const password = temporaryPassword();
  await cognito().send(new AdminSetUserPasswordCommand({ ...input, Password: password, Permanent: false }));
  await cognito().send(new AdminUserGlobalSignOutCommand(input));
  return { temporaryPassword: password };
}

export async function deleteAdmin(id: string) {
  await assertPlainAdmin(id);
  await cognito().send(new AdminDeleteUserCommand({ UserPoolId: authConfig().userPoolId, Username: id }));
}
