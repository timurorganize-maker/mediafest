import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-12">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-xl font-extrabold tracking-tight">
            медиа<span className="text-[#b7a9ff]">фест</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-white/55">
            Фестиваль медиа для школьников Казани. {siteConfig.school.address}
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-white/70">
          <span className="mb-1 text-xs font-semibold uppercase tracking-wide text-white/40">
            Контакты организаторов
          </span>
          <a href={`mailto:${siteConfig.contacts.email}`} className="hover:text-white">
            {siteConfig.contacts.email}
          </a>
          <a href={siteConfig.contacts.telegram} className="hover:text-white" target="_blank" rel="noreferrer">
            Telegram
          </a>
          <a href={siteConfig.contacts.vk} className="hover:text-white" target="_blank" rel="noreferrer">
            VK
          </a>
        </div>

        <div className="flex flex-col gap-2 text-sm text-white/70">
          <span className="mb-1 text-xs font-semibold uppercase tracking-wide text-white/40">
            Организаторам
          </span>
          <a href="/admin" className="hover:text-white">
            Вход в базу заявок
          </a>
        </div>
      </Container>

      <Container className="mt-10 border-t border-white/10 pt-6 text-xs text-white/40">
        © {new Date().getFullYear()} Медиа Фест · Школа №71, Казань
      </Container>
    </footer>
  );
}
