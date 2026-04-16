//
// This is only a SKELETON file for the 'Conway's Game of Life' exercise. It's been provided
// as a convenience to get you started writing code faster.
//

export class GameOfLife {
  constructor(matrix) {
    this.matrix = matrix;
    this.result = [];
  }

  neighbourCheck(row, col){
    let count = 0;
    let dirX = [-1, 0, 1];
    let dirY = [-1, 0, 1];
    for(let x of dirX){
      let rowIndx = row + x;
      if(rowIndx >= 0 && rowIndx < this.matrix.length ){
        for(let y of dirY){ 
          let colIndx = col + y;
          // console.log(rowIndx);
          if(colIndx >= 0 && colIndx < this.matrix[rowIndx].length && this.matrix[rowIndx][colIndx] === 1){
            count++;
          }
          // console.log(this.matrix);
        } 
      }
      
    }
    if(this.matrix[row][col] === 1){
      return count - 1;
    }else{
      return count;
    }
  }

  tick() {
    if(this.matrix.length === 0) return;
    for(let i=0;i<this.matrix.length;i++){
      let row = this.matrix[i];
      this.result.push([...row]);
      for(let j=0;j<row.length; j++){
        let checkAliveNeighbourCount = this.neighbourCheck(i,j);
        if(this.result[i][j] === 0){ // dead cells
          if(checkAliveNeighbourCount === 3){
            console.log(i,j, checkAliveNeighbourCount);
            this.result[i][j] = 1;
          }
        }else{ // live cells
          if(checkAliveNeighbourCount < 2 || checkAliveNeighbourCount > 3){
            this.result[i][j] = 0;
          }
        }
      }
    }
  }

  

  state() {
    this.result.forEach(ele => console.log(ele.join(" ")))
    return this.result;
  }
}
