import {
  getAppStoreHref,
  hasDirectAppStoreListing,
  APP_SHORT_NAME,
} from "@/lib/siteConfig";

type AppStoreLinkProps = {
  label?: string;
  className?: string;
  showPendingNote?: boolean;
};

export default function AppStoreLink({
  label,
  className = "inline-block rounded-full bg-brand px-8 py-3.5 font-semibold text-white shadow-sm transition hover:bg-ink focus:outline-none focus-visible:ring-4 focus-visible:ring-mint/40",
  showPendingNote = false,
}: AppStoreLinkProps) {
  const isDirectListing = hasDirectAppStoreListing();
  const buttonLabel =
    label || (isDirectListing ? "Download on the App Store" : "Find on the App Store");

  return (
    <div className="text-center">
      <a
        href={getAppStoreHref()}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {buttonLabel}
      </a>
      {showPendingNote && !isDirectListing ? (
        <p className="mx-auto mt-4 max-w-md text-sm text-slate-500">
          {APP_SHORT_NAME} is on the App Store. Search for{" "}
          <strong>Home Cents Family Budgeting</strong> if the button does not open
          the listing yet.
        </p>
      ) : null}
    </div>
  );
}
