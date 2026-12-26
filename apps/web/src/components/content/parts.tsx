import type { ReactNode } from "react";

type Item = { title: string; text: string };

export const lower = (name: string) => name.charAt(0).toLowerCase() + name.slice(1);
export const number = (index: number) => String(index + 1).padStart(2, "0");

export const Heading = ({ children }: { children: ReactNode }) => <h2 className="ul content-h2">{children}</h2>;

export const Split = ({ title, intro }: { title: string; intro: string }) => (
  <div className="split-head">
    <div><Heading>{title}</Heading></div>
    {intro && <p className="lede">{intro}</p>}
  </div>
);

export const Dots = ({ items, tone }: { items: string[]; tone: string }) => (
  <ul className={`dots ${tone}`}>{items.map((item) => <li key={item}>{item}</li>)}</ul>
);

export const Numbered = ({ items }: { items: Item[] }) => (
  <div className="numbered">
    {items.map((item, index) => (
      <div key={index}>
        <b className="num">{number(index)}</b>
        <span><b>{item.title}</b><span>{item.text}</span></span>
      </div>
    ))}
  </div>
);

export const Tiles = ({ items }: { items: Item[] }) => (
  <div className="grid tiles">
    {items.map((item, index) => (
      <div key={index}><b>{item.title}</b><span>{item.text}</span></div>
    ))}
  </div>
);
