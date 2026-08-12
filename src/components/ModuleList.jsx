import ModuleRow from "./ModuleRow";

/**
 * ModuleList — vertical timeline of a grade's modules.
 * Props: gradeNumber (number), modules (array)
 */
export default function ModuleList({ gradeNumber, modules }) {
  return (
    <ol className="relative">
      {/* connecting spine */}
      <div
        aria-hidden="true"
        className="absolute left-5 top-4 bottom-4 w-px bg-gradient-to-b from-amber-400/50 via-coral-500/40 to-rose-500/30"
      />
      <div className="space-y-5">
        {modules.map((module, index) => (
          <ModuleRow
            key={module.title}
            gradeNumber={gradeNumber}
            module={module}
            index={index}
          />
        ))}
      </div>
    </ol>
  );
}
