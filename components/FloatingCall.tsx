import { TEL_HREF } from "@/lib/site";
import PhoneIcon from "./PhoneIcon";

export default function FloatingCall() {
  return (
    <a className="float-call" href={TEL_HREF} aria-label="Call Eve to book">
      <PhoneIcon />
      Call to Book
    </a>
  );
}
