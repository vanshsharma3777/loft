import { currentUser } from "@/lib/identity";
import { SignIn } from "./account";

export default async function Restricted({ children, title }: {
  children: React.ReactNode;
  title: string;
}) {
  if (await currentUser()) return children;
  return <>
    <small>LearnStack</small>
    <h1>{title}</h1>
    <p>Sign in to open this page. You can still read lessons, run code and share it without an account.</p>
    <SignIn/>
  </>;
}
