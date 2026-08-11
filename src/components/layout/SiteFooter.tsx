import SocialLinks from '@/components/ui/SocialLinks';
import { fill, getDictionary, type Locale } from '@/i18n';

export default function SiteFooter({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);

  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex w-full max-w-page flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-faint">
          {fill(t.footer.copyright, { year: new Date().getFullYear() })}
        </p>

        <SocialLinks variant="icons" />
      </div>
    </footer>
  );
}
