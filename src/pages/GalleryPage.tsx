import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Split from "@/components/Split";
import { events, socialLinks } from "@/lib/siteData";

type Open = { album: number; photo: number } | null;

export default function GalleryPage() {
  const [open, setOpen] = useState<Open>(null);
  const album = open ? events[open.album] : null;
  const photo = album && open ? album.photos[open.photo] : null;

  const move = (step: number) => setOpen((current) => {
    if (!current) return current;
    const count = events[current.album].photos.length;
    return { ...current, photo: (current.photo + step + count) % count };
  });

  return (
    <>
      <section className="page-head shell">
        <p className="kicker" data-reveal>Galerie</p>
        <Split as="h1" lines={["Quelques moments", "qu’on aime revoir."]} />
      </section>

      {events.map((event, albumIndex) => (
        <section className="section shell album" key={event.id} aria-labelledby={`${event.id}-title`}>
          <header className="album-head" data-reveal>
            <h2 id={`${event.id}-title`}>{event.title}</h2>
            <p className="album-meta">{event.date} · {event.location}</p>
            <p>{event.description}</p>
          </header>
          <div className={`mosaic mosaic-${event.photos.length}`} data-stagger>
            {event.photos.map((item, photoIndex) => (
              <button type="button" key={item.src} onClick={() => setOpen({ album: albumIndex, photo: photoIndex })} aria-label={`Agrandir : ${item.caption}`}>
                <img src={item.src} alt={item.caption} loading="lazy" />
              </button>
            ))}
          </div>
        </section>
      ))}

      <p className="shell gallery-more" data-reveal>
        Plus de photos sur notre <a href={socialLinks.facebook} target="_blank" rel="noreferrer">page Facebook</a>.
      </p>

      <Dialog.Root open={Boolean(photo)} onOpenChange={(value) => { if (!value) setOpen(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="lightbox-overlay" />
          <Dialog.Content
            className="lightbox"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") move(1);
              if (event.key === "ArrowLeft") move(-1);
            }}
          >
            {album && photo && open && (
              <>
                <Dialog.Title className="sr-only">{album.title}</Dialog.Title>
                <Dialog.Description className="sr-only">Flèches gauche et droite pour naviguer, Échap pour fermer.</Dialog.Description>
                <Dialog.Close className="lightbox-close" aria-label="Fermer"><X size={22} aria-hidden="true" /></Dialog.Close>
                <div className="lightbox-stage">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={photo.src}
                      src={photo.src}
                      alt={photo.caption}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.25 }}
                    />
                  </AnimatePresence>
                </div>
                <div className="lightbox-bar">
                  <button type="button" onClick={() => move(-1)} aria-label="Photo précédente"><ArrowLeft size={20} aria-hidden="true" /></button>
                  <p>{photo.caption}<small>{open.photo + 1} / {album.photos.length}</small></p>
                  <button type="button" onClick={() => move(1)} aria-label="Photo suivante"><ArrowRight size={20} aria-hidden="true" /></button>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
