import { Link } from "react-router-dom";
import { ArrowLeft, MapPinned } from "lucide-react";

export default function NotFoundPage() {
  return <section className="empty-page"><span className="empty-icon"><MapPinned size={25} /></span><div className="page-eyebrow">404 · PAGE NOT FOUND</div><h1>This page isn’t in the city map.</h1><p>The address may have changed or the page may not exist.</p><Link className="button-primary" to="/"><ArrowLeft size={15} /> Back to overview</Link></section>;
}
