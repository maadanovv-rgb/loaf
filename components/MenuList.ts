// const menu = [
//   {
//     title: "Coffee",
//     items: [
//       { name: "Espresso", desc: "30 ml / Double 230", price: 150 },
//       { name: "Americano", desc: "Espresso with water / 150 ml", price: 170 },
//       { name: "Cappuccino", desc: "Espresso with milk / 200 ml", price: 190 },
//       { name: "Flat White", desc: "Espresso with milk / 200 ml", price: 210 },
//       { name: "Latte", desc: "Espresso, milk & foam / 300 ml", price: 210 },
//     ],
//   },
//   {
//     title: "Bakery",
//     items: [
//       { name: "Banana Loaf", desc: "Walnuts / 150 g", price: 180 },
//       { name: "Cheesecake", desc: "Classic New York / 120 g", price: 220 },
//       { name: "Croissant", desc: "Freshly baked", price: 130 },
//     ],
//   },
// ];

// export default function MenuList() {
//   return (
//     <div className="mt-8 grid gap-10">
//       {menu.map((section) => (
//         <section key={section.title}>
//           <h2 className="text-2xl font-semibold tracking-tight">{section.title}</h2>

//           <div className="mt-4 grid gap-4">
//             {section.items.map((it) => (
//               <div key={it.name} className="flex items-start justify-between gap-6 border-b border-black/10 pb-4">
//                 <div>
//                   <div className="text-lg">{it.name}</div>
//                   <div className="text-sm text-black/60 mt-1">{it.desc}</div>
//                 </div>
//                 <div className="text-lg tabular-nums whitespace-nowrap">
//                   {it.price} <span className="text-black/60 text-sm">som</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>
//       ))}
//     </div>
//   );
// }