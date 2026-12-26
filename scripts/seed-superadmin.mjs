// Creates the first superadmin. Run: USER_POOL_ID=... pnpm seed:superadmin you@example.com
// Needs AWS credentials allowed to manage the pool. Nothing is stored in this repository.
import { randomInt } from "node:crypto";
import {
  AdminAddUserToGroupCommand,
  AdminCreateUserCommand,
  CognitoIdentityProviderClient,
} from "@aws-sdk/client-cognito-identity-provider";

const email = process.argv[2]?.trim().toLowerCase();
const userPoolId = process.env.USER_POOL_ID;
if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !userPoolId) {
  console.error("Usage: USER_POOL_ID=<pool id> pnpm seed:superadmin <email>");
  process.exit(1);
}

const sets = ["abcdefghjkmnpqrstuvwxyz", "ABCDEFGHJKLMNPQRSTUVWXYZ", "23456789", "!@#$%*?-"];
const chars = sets.map((set) => set[randomInt(set.length)]);
while (chars.length < 20) chars.push(sets.join("")[randomInt(sets.join("").length)]);
for (let i = chars.length - 1; i > 0; i--) {
  const j = randomInt(i + 1);
  [chars[i], chars[j]] = [chars[j], chars[i]];
}
const password = chars.join("");

const client = new CognitoIdentityProviderClient({ region: process.env.APP_AWS_REGION ?? "ap-south-1" });
let username = email;
try {
  const created = await client.send(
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
  username = created.User.Username;
  console.log(`Created ${email}\nTemporary password (shown once, valid 7 days): ${password}`);
} catch (error) {
  if (error.name !== "UsernameExistsException") throw error;
  console.log(`${email} already exists; its password is unchanged.`);
}
await client.send(new AdminAddUserToGroupCommand({ UserPoolId: userPoolId, Username: username, GroupName: "superadmin" }));
console.log("Superadmin role granted.");
