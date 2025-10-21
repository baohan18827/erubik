const dropZone = document.getElementById("dropZone");
const sourceZone = document.getElementById("sourceZone");
for (let i=0;i<9;i++) {
	const cell=document.createElement("div");
	cell.addEventListener("dragover", allowDrop);
	cell.addEventListener("drop",drop);
	dropZone.appendChild(cell);
}
function allowDrop(e) {
	e.preventDefault();
}
function drop(e) {
	e.preventDefault();
	const id=e.dataTransfer.getData("id");
	const img=document.getElementById(id);
	if (!e.target.hasChildNodes()) {
		e.target.appendChild(img);
	}
}
const images=document.querySelectorAll("#sourceZone img");
images.forEach(img => {
	img.addEventListener("dragstart",drag);
});
function drag(e) {
	e.dataTransfer.setData("id", e.target.id);
}