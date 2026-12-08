import SocialLinks from '@/components/ui/SocialLinks';
import { fill, getDictionary, type Locale } from '@/i18n';

export default function SiteFooter({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);

  return (
    <footer className="mt-16 border-t border-line sm:mt-24">
      <div className="mx-auto flex w-full max-w-page flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-10">
        <p className="text-sm text-faint">
          {fill(t.footer.copyright, { year: new Date().getFullYear() })}
        </p>

        <SocialLinks variant="icons" />
      </div>
    </footer>
  );
}
