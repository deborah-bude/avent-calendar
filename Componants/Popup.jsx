"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const primaryButton =
    "cursor-pointer rounded-full px-6 py-2.5 font-nunito font-bold bg-secondary text-font hover:bg-primary dark:bg-caseCalendar-two-dark dark:text-font-dark dark:hover:bg-background-two-dark disabled:opacity-50 disabled:cursor-not-allowed";

const secondaryButton =
    "cursor-pointer rounded-full px-5 py-2 text-sm font-nunito font-semibold border-2 border-secondary text-font hover:bg-primary dark:border-caseCalendar-two-dark dark:text-font-dark dark:hover:bg-caseCalendar-two-dark";

// Normalise une réponse pour une comparaison tolérante :
// casse, accents, ponctuation, articles en tête et pluriel en « s ».
function normalizeAnswer(str) {
    return str
        .toLowerCase()
        .replace(/œ/g, "oe")
        .replace(/æ/g, "ae")
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9]+/g, " ")
        .trim()
        .replace(/^(le|la|les|l|un|une|des|du|de la|de l)\s+/, "")
        .split(" ")
        .map((word) => (word.length > 3 ? word.replace(/s$/, "") : word))
        .join(" ");
}

export default function Popup({ className, current, isOpen, setIsOpen }) {
    const [isHintVisible, setIsHintVisible] = useState(false);
    const [answer, setAnswer] = useState("");
    const [showAnswer, setShowAnswer] = useState(null); // null | "correct" | "wrong"
    const [result, setResult] = useState(null); // null | "correct" | "wrong"

    const close = () => setIsOpen(false);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => e.key === "Escape" && setIsOpen(false);
        document.addEventListener("keydown", onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [isOpen, setIsOpen]);

    function submitAnswer(e) {
        e.preventDefault();
        const ok = normalizeAnswer(answer) === normalizeAnswer(current.answer);
        setResult(ok ? "correct" : "wrong");
    }

    function renderContent(item) {
        switch (item?.type) {
            case "riddle":
                return (
                    <div className="flex w-full flex-col gap-5">
                        <p className="text-base sm:text-lg leading-relaxed">
                            {item.question}
                        </p>

                        {isHintVisible ? (
                            <p className="">
                                <span className="font-bold"> Indice :</span> {item.hint}
                            </p>
                        ) : (
                            <button type="button" className={`${secondaryButton} self-center`} onClick={() => setIsHintVisible(true)}>
                                Demander un indice
                            </button>
                        )}

                        <form className="flex flex-col gap-2 text-left" onSubmit={submitAnswer}>
                            <label htmlFor="answer" className="font-bold">
                                Votre réponse
                            </label>
                            <div className="flex flex-col gap-3 sm:flex-row">
                                <input
                                    id="answer"
                                    type="text"
                                    autoComplete="off"
                                    placeholder="Votre réponse…"
                                    value={answer}
                                    onChange={(e) => { setAnswer(e.target.value); }}
                                    className={`flex-1 rounded-full border-2 bg-background-one px-5 py-2.5 transition-colors placeholder:text-[#8A97A8] focus:border-primary dark:bg-caseCalendar-one-dark dark:focus:border-background-two-dark 
                                        ${result === "wrong" ? "border-[#C96B6B]"
                                            : result === "correct"
                                                ? "border-[#4E9A74]"
                                                : "border-secondary dark:border-caseCalendar-two-dark"
                                        }`}
                                />
                                <button type="submit" className={primaryButton} disabled={!answer.trim()}>
                                    Valider
                                </button>
                            </div>
                            <p className="text-xs">
                                Pensez aux accents : une réponse sans accents sera considérée comme incorrecte.
                            </p>
                        </form>

                        {showAnswer ?
                            <p>Réponse : {item.answer}</p>
                            : <button type="button" className={`${primaryButton} self-center`} onClick={() => setShowAnswer(true)}>
                                Vous donner votre langue au chat ?
                            </button>}

                        {result === "correct" && (
                            <p role="status" className="rounded-xl bg-[#E4F5ED] px-4 py-3 font-bold text-[#2D6B4F] dark:bg-[#2D463F] dark:text-[#B5E3CB]">
                                Bravo, c&apos;est la bonne réponse !
                            </p>
                        )}
                        {result === "wrong" && (
                            <p role="status" className="rounded-xl bg-[#F8E4E4] px-4 py-3 font-bold text-[#9B3B3B] dark:bg-[#4A2D2D] dark:text-[#F0B8B8]">
                                Ce n&apos;est pas ça… réessayez !
                            </p>
                        )}
                    </div>
                );
            case "joke":
                return (
                    <div className="flex w-full flex-col items-center gap-5">
                        <p className="text-lg leading-relaxed">{item.question}</p>
                        {showAnswer ? (
                            <p role="status" className="popup-reveal rounded-xl bg-background-two px-4 py-3 text-lg font-bold dark:bg-background-two-dark">
                                {item.answer}
                            </p>
                        ) : (
                            <button type="button" className={primaryButton} onClick={() => setShowAnswer(true)}>
                                Voir la réponse
                            </button>
                        )}
                    </div>
                );
            case "illustration":
                return (
                    <figure className="flex flex-col items-center justify-center gap-6">
                        <Image src={`calendar/${item.id}/${item.imgSrc}`} alt={item.imgAlt ?? item.title} width="300" height="100" unoptimized className="h-auto max-w-full rounded-xl border-2 border-secondary" />
                        {item.imgAlt && (
                            <figcaption className="mt-3 text-sm italic text-[#5E6A7A] dark:text-[#A5B2C4]">{item.description}</figcaption>
                        )}
                    </figure>
                );
            case "activity":
                return (
                    <div className="flex flex-col items-center justify-center gap-6">
                        <p className="text-lg leading-relaxed">{item.description}</p>
                        <Image src={`calendar/${item.id}/${item.preview}`} alt={item.imgAlt ?? item.title} width="300" height="100" unoptimized className="h-auto max-w-full rounded-xl border-2 border-secondary" />
                        {item.document ? (
                            <a href={`calendar/${item.id}/${item.document}`} target="_blank" rel="noopener noreferrer" className={primaryButton}>
                                Accéder à l&apos;activité
                            </a>
                        ) : (
                            <p className="text-sm italic text-[#5E6A7A] dark:text-[#A5B2C4]">Pas de document pour cette activité, amusez-vous bien !</p>
                        )}
                    </div>
                );
            default:
                return null;
        }
    }

    return (
        <section
            className="popup-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0F1726]/60 p-3 sm:p-4 backdrop-blur-sm"
            onClick={close}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="popup-title"
                onClick={(e) => e.stopPropagation()}
                className={`popup ${className} popup-panel relative flex max-h-[90dvh] w-full max-w-2xl flex-col items-center gap-5 sm:gap-6 overflow-y-auto rounded-2xl border-2 border-secondary bg-caseCalendar-one dark:bg-caseCalendar-one-dark px-4 py-6 sm:px-6 sm:py-8 text-center font-nunito text-font shadow-2xl dark:border-caseCalendar-two-dark dark:text-font-dark`}
            >
                <button
                    type="button"
                    onClick={close}
                    aria-label="Fermer la popup"
                    className="absolute right-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-font transition-colors dark:bg-white/50 hover:bg-secondary/30 dark:text-font-dark dark:hover:bg-font-dark/10"
                >
                    <Image src="/cross.svg" alt="" width={100} height={100} />
                </button>

                <section className="flex flex-col items-center gap-3">
                    <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border-2 border-secondary bg-background-one font-cinzel text-3xl sm:text-4xl shadow-md dark:border-caseCalendar-two-dark dark:bg-caseCalendar-one-dark">
                        {current?.id}
                    </div>
                    <h2 id="popup-title" className="px-8 font-cinzel text-lg sm:text-xl md:text-2xl">
                        {current?.title}
                    </h2>
                    <p className="text-sm text-secondary" aria-hidden="true">✦ ✦ ✦</p>
                </section>

                {renderContent(current)}
            </div>
        </section>
    );
}
