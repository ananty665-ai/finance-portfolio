import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";

const groups: [string, string, Project["type"]][] = [
  ["quant", "Finance projects", "Quant"], ["excel", "Excel models", "Excel"], ["research", "Research", "Research"],
];

export default function Home() {
  const history = [["Experience", profile.experience], ["Education", profile.education], ["Certifications", profile.certifications]] as const;
  const hasResume = existsSync(join(process.cwd(), "public", profile.resume));
  return (<>
    <section className="hero">
      <h1>{profile.name}</h1>
      <p className="lead">{profile.headline}</p>
      <p className="links">
        {hasResume && <a className="button" href={profile.resume} download>Download resume</a>}
        {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
        {profile.github && <a href={profile.github}>GitHub</a>}
      </p>
    </section>
    <section id="about" className="row">
      <h2>Profile</h2>
      <div>
        <p>{profile.about}</p>
        {Object.entries(profile.skills).map(([k, v]) => <p key={k}><strong>{k} skills:</strong> {v.join(", ")}</p>)}
      </div>
    </section>
    {history.map(([label, items]) => (
      <section key={label} className="row">
        <h2>{label}</h2>
        <div>{items.map((i, n) => <article key={n}><h3>{i.title}</h3><small>{i.period}</small><p>{i.detail}</p></article>)}</div>
      </section>
    ))}
    {groups.filter(([, , type]) => projects.some(p => p.type === type)).map(([id, label, type]) => (
      <section key={id} id={id} className="row">
        <h2>{label}</h2>
        <div>{projects.filter(p => p.type === type).map(p => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="item">
            <h3>{p.title}</h3><p>{p.summary}</p><small>{p.tools.join(", ")}</small>
          </Link>
        ))}</div>
      </section>
    ))}
  </>);
}
