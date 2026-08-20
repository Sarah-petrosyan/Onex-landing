import { createRoot } from 'react-dom/client'
import './App.css'
import App from "./App.tsx";

createRoot(document.getElementById('root')!).render(
<App />
)

// let tree={
//     tag:'div',
//     children:[
//         {
//             tag:'h2',
//             className:"title",
//             children:[
//                 {
//                     tag:null,
//                     children:"Sarah"
//                 }
//             ]
//         },
//         {
//             tag:'h2',
//             children:[
//                 {
//                     tag:null,
//                     children:"Suren"
//                 }
//             ]
//         },{
//             tag:'p',
//             children:[
//                 {
//                     tag:'span',
//                     children:"Lorem"
//                 },{
//                 tag: null,
//                     children: "...."
//                 }
//             ]
//         },
//     ]
// }