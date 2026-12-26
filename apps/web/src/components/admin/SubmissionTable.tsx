import type { Submission } from "@/server/submissions";

const when = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

/** Everything here was typed by the public, so it is rendered as plain text only. */
export default function SubmissionTable({ type, items }: { type: Submission["type"]; items: Submission[] }) {
  if (!items.length) return <p>Nothing here yet.</p>;
  const contact = type === "contact";
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Received (IST)</th>
            {contact && <><th>Name</th><th>Phone</th></>}
            <th>Email</th>
            {contact && <><th>About</th><th>Message</th></>}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{when.format(new Date(item.createdAt))}</td>
              {contact && <><td>{item.name}<br /><small>{item.role} · {item.language}</small></td><td>{item.phone}</td></>}
              <td>{item.email || "—"}</td>
              {contact && <><td>{item.topic}</td><td className="message">{item.message}</td></>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
