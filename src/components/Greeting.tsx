import type { JSX } from "react";

type GreetingProps = {
  name: string;
};

export function Greeting({ name }: GreetingProps): JSX.Element {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>Welcome to best practices with Vercel Skills.</p>
    </div>
  );
}
