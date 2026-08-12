import ClassRow from "./ClassRow";

/**
 * ClassList — vertical timeline of a module's classes.
 * Props: gradeNumber (number), moduleIndex (number), classes (array)
 */
export default function ClassList({ gradeNumber, moduleIndex, classes }) {
  return (
    <ol className="relative">
      <div
        aria-hidden="true"
        className="absolute left-5 top-4 bottom-4 w-px bg-gradient-to-b from-amber-400/50 via-coral-500/40 to-rose-500/30"
      />
      <div className="space-y-5">
        {classes.map((classItem, index) => (
          <ClassRow
            key={classItem.title}
            gradeNumber={gradeNumber}
            moduleIndex={moduleIndex}
            classItem={classItem}
            index={index}
          />
        ))}
      </div>
    </ol>
  );
}
