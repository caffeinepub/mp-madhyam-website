import { useGetSiteSettings } from '../hooks/useQueries';

export default function Ticker() {
  const { data: siteSettings } = useGetSiteSettings();

  if (!siteSettings?.siteTextBar) return null;

  return (
    <div className="bg-primary text-primary-foreground py-3 overflow-hidden">
      <div className="flex whitespace-nowrap">
        <div className="ticker-scroll flex gap-16 px-8">
          <span className="text-sm md:text-base font-medium">
            {siteSettings.siteTextBar}
          </span>
          <span className="text-sm md:text-base font-medium">
            {siteSettings.siteTextBar}
          </span>
        </div>
      </div>
    </div>
  );
}
