class FoodMange {
  constructor() {
    this.arrFood = [];
  }

  addFood(food) {
    this.arrFood.push(food);
  }

  /**
   * 1. Tạo biến index = -1
   * 2. Duyệt danh sách arrFood
   *      2.1. Tạo biến foodItem = arrFood[i]
   *      2.2. Nếu foodItem.id === id
   *          => true => Cập giá trị mới cho index: index = i
   *                  => Dừng vòng lặp: break
   * 3. Trả về index
   */
  findIndexFood(id) {
    let index = -1;
    for (let i = 0; i < this.arrFood.length; i++) {
      const foodItem = this.arrFood[i];
      if (foodItem.id === id) {
        index = i;
        break;
      }
    }
    return index;
  }

  deleteFood(id) {
    const index = this.findIndexFood(id);
    if (index !== -1) {
      // Xoá phần tử của mảng
      this.arrFood.splice(index, 1);
    }
  }

  getFoodById(id) {
    const index = this.findIndexFood(id);
    if (index !== -1) {
      return this.arrFood[index];
    }
  }

  updateFoodById(food) {
    // tìm vị trí của món ăn
    const index = this.findIndexFood(food.id);
    if (index !== -1) {
      // cap nhat
      this.arrFood[index] = food;
    }
  }

  /**
   * 0. Tạo ra mảng foodFiltered = []
   * 1. Duyệt qua mảng arrFood
   *    1.1. const food = arrFood[i]
   *    1.2. Nếu food.type trùng với type
   *        => true => Thêm food vào foodFiltered
   * 2. Trả về mảng foodFiltered
   */
  filterFood(type) {
    if (type === "all") {
      return this.arrFood;
    }

    let foodFiltered = [];

    for (let i = 0; i < this.arrFood.length; i++) {
      const food = this.arrFood[i];
      if (food.type === type) {
        foodFiltered.push(food);
      }
    }

    return foodFiltered;
  }
}

export default FoodMange;
