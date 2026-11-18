import { redirect } from "next/navigation";

/** Oude URL – doorverwijzen naar Wie ben ik om duplicate content te vermijden */
export default function WatIsReflexologie() {
  redirect("/wie-ben-ik");
}
