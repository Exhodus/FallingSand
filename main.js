const tablero = document.getElementById("tablero");
const ctx = tablero.getContext("2d");
let presionado = false;

const CELL_SIZE = 4;
const COLS = tablero.width / CELL_SIZE;  // 250 columnas
const ROWS = tablero.height / CELL_SIZE; // 250 filas

// Crear grid (0 = vacío, 1 = arena)
// esto crea una array con "ROWS" y la llena de NULL, para poder recorrerla con map
// y crear una array de "COLS" para llenarla de 0s
let grid = Array(ROWS).fill(null).map(() => Array(COLS).fill(0));

tablero.addEventListener("mousedown", () => {presionado = true;})
tablero.addEventListener("mouseup", () => {presionado = false;})

//Generar arena
tablero.addEventListener("mousemove", (event) =>{
    const rect = tablero.getBoundingClientRect();

    if(presionado){
        const rect = tablero.getBoundingClientRect();
        let mouseX = event.clientX - rect.left;
        let mouseY = event.clientY - rect.top;

        //Cáclulo de la celda
        let x = Math.round(mouseX / CELL_SIZE);
        let y = Math.round(mouseY / CELL_SIZE);

        grid[x][y] = 1;
    }
});


function draw() {
    ctx.clearRect(0,0, tablero.width, tablero.height);
    for( let i = 0; i < ROWS; i++){
        for( let j = 0; j < COLS; j++){
            if(grid[i][j] === 1){
                ctx.fillStyle = "black";
                ctx.fillRect(i*CELL_SIZE, j*CELL_SIZE, CELL_SIZE, CELL_SIZE);
                ctx.stroke();
            } else {
            }
        }
    }
}


function update(){
    // Empezar desde la penúltima fila y subir
    for(let y = ROWS - 2; y > 0; y--) {
        for(let x = 0; x < COLS; x++) {
            if (grid[x][y] === 1){
                if(grid[x][y+1] === 0){
                    grid[x][y+1] = 1;
                    grid[x][y] = 0;
                } else if (grid[x][y+1] === 1){
                    let puedeIzq = (x-1 >= 0) && (grid[x-1][y+1] === 0);
                    let puedeDer = (x+1 < COLS) && (grid[x+1][y+1] === 0);

                    if(puedeIzq && puedeDer){
                        let rand = Math.floor(Math.random() * 10);
                        if(rand > 5){
                            grid[x+1][y+1] = 1;
                        } else {
                            grid[x-1][y+1] = 1;
                        }
                        grid[x][y] = 0;
                    } else if (puedeDer) {
                        grid[x+1][y+1] = 1;
                        grid[x][y] = 0;
                    } else if (puedeIzq) {
                        grid[x-1][y+1] = 1;
                        grid[x][y] = 0;
                    }
                }
            }
        }
    }
}


function gameLoop() {
    update();
    draw();

    requestAnimationFrame(gameLoop);
}

gameLoop();