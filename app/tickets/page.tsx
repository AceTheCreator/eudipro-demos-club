import { redirect } from "next/navigation";

/** Tickets are sold in the tickets section of the event page; kept for old links. */
export default function Tickets() {
  redirect("/club#tickets");
}
