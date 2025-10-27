const panier=[]
function SubmitAjouter(liste) {
    let MotSaisie=document.getElementById("MotsSaisie")
    let ol=document.getElementById("listeSaisie")
    const valeur=MotSaisie.value
    if(valeur != ""){
        panier.push(valeur)
        const li=document.createElement("li")
        li.textContent=valeur
        ol.appendChild(li)
        MotSaisie.value=""
        MotSaisie.focus()
    document.getElementById("ListeJeu").style.display='block'
    document.getElementById("ListeMots").style.display='none'
    }
}console.log(panier)



function Afficher() {
   const li=document.createElement("li")
    let ol=document.getElementById("MotsOrdre")
    let MotTrie=panier.sort()
    li.textContent=MotTrie
    ol.appendChild(li)
    document.getElementById("ListeJeu").style.display='block'
    document.getElementById("ListeOdre").style.display='block'
    console.log(panier)
}
