import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return projects.find(p => p.slug === slug);
};
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return { title: p?.title, description: p?.summary };
}

export default async function Page({ params }: Props) {
  const p = await find(params);
  if (!p) notFound();
  return (
    <article className="detail">
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>
      <p><small>{p.tools.join(", ")}</small></p>
      {p.sections?.map(s => <section key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></section>)}
      {p.preview && (
        <div className="scroll"><table>
          <thead><tr>{p.preview[0].map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
          <tbody>{p.preview.slice(1).map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
        </table></div>
      )}
      {p.file?.endsWith(".pdf") && <iframe src={p.file} title={`Preview of ${p.title}`} />}
      <p className="links">
        {p.file ? <a className="button" href={p.file} download>Download file</a> : p.type !== "Quant" && <span>File not added yet.</span>}
        {p.repo && <a href={p.repo}>View code</a>}
      </p>
    </article>
  );
}
