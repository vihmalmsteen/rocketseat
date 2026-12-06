export function title(title) {
    const comp_h1 = document.createElement('h1')
    comp_h1.textContent = title
    document.body.appendChild(comp_h1)
}