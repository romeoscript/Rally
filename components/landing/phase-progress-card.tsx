// import { Button } from "@/components/ui/button"
// import { Phase } from "@/types/phase"
// import { Flag } from "lucide-react"

// interface PhaseCardProps {
//   phase: Phase
//   isCurrent?: boolean
// }

// export  function PhaseCard({ phase, isCurrent = false }: PhaseCardProps) {
//   return (
//     <div className="relative w-full max-w-md rounded-lg p-6 text-white">
//       {isCurrent && (
//         <div className="absolute -right-8 top-4 -translate-y-1/2 transform">
//           <Flag className="h-6 w-6 text-orange-500" />
//         </div>
//       )}
//       <div className="flex items-center justify-between mb-4">
//         <Button className="rounded-full bg-orange-500 px-4 py-1 text-sm font-semibold text-white hover:bg-orange-600">
//           {phase.name}
//         </Button>
//         <p className="text-gray-400 text-sm">{phase.price}</p>
//       </div>

//       <h2 className="mb-6 text-xl font-semibold">{phase.title}</h2>

//       <div className="mb-4">
//         <div className="flex items-center justify-between mb-2">
//           <p className="text-gray-400 text-sm">Progress</p>
//           <p className="text-gray-400 text-sm">{`${phase.progress.current} / ${phase.progress.total}`}</p>
//         </div>
//         <div className="h-2 w-full rounded-full bg-gray-700">
//           <div className="h-full rounded-full bg-white" style={{ width: `${phase.progress.percentage}%` }} />
//         </div>
//       </div>

//       <p className="mb-6 text-gray-400 text-sm">{phase.tokens}</p>

//       <h3 className="mb-3 text-lg font-semibold">Milestones:</h3>
//       <ul className="space-y-2">
//         {phase.milestones.map((milestone, index) => (
//           <li key={index} className="flex items-center gap-2">
//             <span className="h-2 w-2 shrink-0 rounded-full bg-orange-500" />
//             <span className="text-gray-400 text-sm">{milestone}</span>
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }
