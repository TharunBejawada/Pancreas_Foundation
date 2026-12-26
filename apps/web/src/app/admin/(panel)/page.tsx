import Link from "next/link";
import ActivityChart from "@/components/admin/ActivityChart";
import Icon, { type IconName } from "@/components/admin/Icon";
import SubmissionList from "@/components/admin/SubmissionList";
import { dailyActivity } from "@/lib/activity";
import { requirePage } from "@/server/auth/session";
import { countSubmissions, listSubmissions, submissionDates } from "@/server/submissions";

const DAYS = 14;
const today = new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Kolkata" });

export default async function Dashboard() {
  const session = await requirePage();
  const since = new Date(Date.now() - DAYS * 24 * 60 * 60 * 1000).toISOString();
  const [contacts, subscribers, latest, messageDates, signupDates] = await Promise.all([
    countSubmissions("contact"),
    countSubmissions("newsletter"),
    listSubmissions("contact", 5),
    submissionDates("contact", since),
    submissionDates("newsletter", since),
  ]);
  const days = dailyActivity(messageDates, signupDates, DAYS);
  const week = days.slice(-7).reduce((total, day) => total + day.messages, 0);

  const stats: { label: string; value: number; icon: IconName; tone: string; href: string }[] = [
    { label: "Contact messages", value: contacts, icon: "inbox", tone: "", href: "/admin/submissions" },
    { label: "Newsletter sign-ups", value: subscribers, icon: "mail", tone: "orange", href: "/admin/submissions?type=newsletter" },
    { label: "Messages in the last 7 days", value: week, icon: "trend", tone: "green", href: "/admin/submissions" },
  ];
  const actions: { label: string; icon: IconName; href: string }[] = [
    { label: "Write an article", icon: "article", href: "/admin/content/blogs/new" },
    { label: "Add a condition", icon: "heart", href: "/admin/content/conditions/new" },
    { label: "Add a procedure", icon: "pulse", href: "/admin/content/procedures/new" },
    { label: "Read messages", icon: "inbox", href: "/admin/submissions" },
    ...(session.role === "superadmin" ? [{ label: "Add or manage admins", icon: "users" as const, href: "/admin/users" }] : []),
    { label: "Open the website", icon: "external", href: "/" },
  ];

  return (
    <>
      <section className="hero">
        <div>
          <h1>Welcome back</h1>
          <p>{today.format(new Date())} · Here is what people have sent to the foundation.</p>
        </div>
        <Link className="button soft" href="/admin/submissions"><Icon name="inbox" />View submissions</Link>
      </section>

      <div className="stats">
        {stats.map((stat) => (
          <Link key={stat.label} className="card stat" href={stat.href}>
            <span className={`stat-icon ${stat.tone}`}><Icon name={stat.icon} /></span>
            <span>
              <b>{stat.value.toLocaleString("en-IN")}</b>
              <span className="label">{stat.label}</span>
            </span>
          </Link>
        ))}
      </div>

      <section className="card">
        <div className="card-head">
          <h2>Activity, last {DAYS} days</h2>
          <div className="legend"><span><i />Messages</span><span><i className="b" />Sign-ups</span></div>
        </div>
        <ActivityChart days={days} />
      </section>

      <div className="columns">
        <section className="card">
          <div className="card-head">
            <h2>Latest messages</h2>
            <Link className="button soft small" href="/admin/submissions">See all</Link>
          </div>
          <SubmissionList items={latest.items} />
        </section>
        <section className="card">
          <div className="card-head"><h2>Quick actions</h2></div>
          <div className="quick">
            {actions.map((action) => (
              <Link key={action.label} href={action.href}>
                <Icon name={action.icon} />
                {action.label}
                <Icon name="arrow" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
