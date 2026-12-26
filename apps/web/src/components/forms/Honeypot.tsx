/** Hidden from people; bots that fill every field give themselves away. */
export default function Honeypot() {
  return (
    <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px" }} />
  );
}
