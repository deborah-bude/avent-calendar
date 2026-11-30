export default function CaseCalendar({ children, className, onClick, locked = false }) {

    return (
        <>
            <div
                onClick={onClick}
                aria-disabled={locked}
                title={locked ? "Patience, cette case n'est pas encore ouverte !" : undefined}
                className={`case-calendar ${className} flex flex-col justify-center items-center ${locked ? "cursor-not-allowed opacity-50 grayscale" : "cursor-pointer"} bg-linear-135 from-50% from-caseCalendar-one to-caseCalendar-two text-[#282828] border-secondary border-2 p-4 rounded-lg dark:from-caseCalendar-one-dark dark:to-caseCalendar-two-dark dark:text-font-dark dark:border-secondary-dark`}
            >
                {children}
            </div>
        </>
    );
}
