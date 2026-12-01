"use client";
import { useState, useSyncExternalStore } from "react";
import CaseCalendar from "../Componants/CaseCalendar";
import NightModeToggle from "../Componants/Nightmode";
import Popup from "../Componants/Popup";
import data from "../data/data.json";


export default function Home() {
  const [selectedItem, setSelectedItem] = useState<(typeof data)[number] | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  // Minuit du jour actuel, lu uniquement dans le navigateur (null au rendu serveur,
  // donc toutes les cases sont verrouillées tant que la page n'est pas hydratée).
  const today = useSyncExternalStore(
    () => () => {},
    () => new Date().setHours(0, 0, 0, 0),
    () => null,
  );

  // Une case s'ouvre le jour correspondant de décembre 2026, à minuit (heure du visiteur).
  function isUnlocked(day: number) {
    return today !== null && today >= new Date(2026, 11, day).getTime();
  }

  function caseType(type: string) {
    switch (type) {
      case "riddle":
        return "Énigme";
      case "illustration":
        return "Illustration";
      case "activity":
        return "Activité";
      case "joke":
        return "Blague";
      default:
        return type;
    }
  }

  return (
    <section className="text-center min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-8 sm:p-10 bg-linear-to-t from-background-one to-background-two dark:from-background-one-dark dark:to-background-two-dark">
      <NightModeToggle />
      <h1 className="text-3xl sm:text-5xl font-bold mb-4 font-cinzel flex flex-col items-center justify-center">Calendrier <span className="text-lg sm:text-2xl">de l&apos;avent</span></h1>
      <h2 className="font-cinzel">✦ Décembre 2026 ✦</h2>
      <section className="calendar-wrapper my-8 sm:my-10">
        <div className="gridCalendar">
          {data.map((item) => {
            const locked = !isUnlocked(item.id);
            return (
              <CaseCalendar
                key={item.id}
                className={`case-calendar-${item.id}`}
                locked={locked}
                onClick={() => {
                  if (locked) return;
                  setIsOpen(true);
                  setSelectedItem(item);
                }}
              >
                <h3 className="font-cinzel text-2xl xl:text-3xl">{item.id}</h3>
                <p className="max-w-full truncate rounded-full bg-background-two dark:bg-background-two-dark px-1.5 py-0.5 text-[11px] sm:text-xs xl:text-base xl:p-2">
                  {locked ? "🔒" : caseType(item.type)}
                </p>
              </CaseCalendar>
            );
          })}
          <div className="case-calendar case-calendar-img1"></div>
          <div className="case-calendar case-calendar-img2"></div>
          
          {isOpen && (
            <Popup className="popup-case-calendar" current={selectedItem} isOpen={isOpen} setIsOpen={setIsOpen} />
          )}
        </div>
      </section>
      <p className="font-nunito">
        ✦ ✦ ✦
      </p>
      <p className="font-nunito">
        Les cases passées restent accessibles jusqu&apos;au 31 décembre 2026.
      </p>
      <p className="my-5 max-w-3xl text-sm">
        Tout le site, les récompenses dans les cases et autres ont été réalisé par moi-même, je vous demanderais donc de respecter tout le travail qui a été réalisé en un mois. La seule chose que je n'ai pas fait son les énigmes et les blagues. Pour les activités manuelles, je les ai trouvé et réecrites pour que ça corresponde au format que je voulais.
      </p>
    </section>
  );
}
