import Food from "./../models/food.js";
import FoodMange from "./../models/foodManage.js";
import Validation from "./../models/validation.js";

const valid = new Validation();

const foodManage = new FoodMange();

function getId(id) {
  return document.getElementById(id);
}

function getInfoFood() {
  // Dom tới các thẻ input ở modal để lấy value của người dùng nhập
  const id = getId("foodID").value;
  const name = getId("tenMon").value;
  const type = getId("loai").value;
  const price = getId("giaMon").value;
  const promotion = getId("khuyenMai").value;
  const status = getId("tinhTrang").value;
  const image = getId("hinhMon").value;
  const description = getId("moTa").value;

  // Tạp flag (cờ): isValid = true => form hop le => add
  // Tạp flag (cờ): isValid = false => form k hop le => X add
  let isValid = true;

  /**
   * Validation
   */
  // check id
  isValid &= valid.checkEmpty(id, "invalidID", "Vui long nhap id");
  // check name
  isValid &= valid.checkEmpty(name, "invalidTen", "Vui long nhap name");

  if (!isValid) return;

  // tạo đối tượng food từ lớp đối tượng Food
  const food = new Food(
    id,
    name,
    type,
    price,
    promotion,
    status,
    image,
    description,
  );
  // gọi phương thức calcPricePromotion để tính giá tiền KM
  food.calcPricePromotion();

  return food;
}

function renderListFood(list) {
  /**
   * hiển thị danh sách món ăn (arrFood) ra ngoài table (UI)
   *    1. Tạo biến contentHTML = "";
   *    2. Duyệt arrFood từ phần i = 0 => i < arrFood.length
   *        2.1. tạo biến foodItem = arrFood[i]
   *        2.2. Tích luỹ vào biến contentHTML; tạo dòng tr
   *             2.2.1. Tạo cột td
   *             2.2.2. Tạo nội dung của cột
   *    3. Dom tới tbody, gắn contentHTML
   */
  let contentHTML = "";
  for (let i = 0; i < list.length; i++) {
    const foodItem = list[i];
    const typeFormat = foodItem.type === "loai1" ? "Chay" : "Mặn";
    const statusFormat = foodItem.status === "0" ? "Hết" : "Còn";
    contentHTML += `
        <tr>
            <td>${foodItem.id}</td>
            <td>${foodItem.name}</td>
            <td>
                <img src="./../../assets/img/${foodItem.image}" width="50" />
            </td>
            <td>${typeFormat}</td>
            <td>${foodItem.price}</td>
            <td>${foodItem.promotion}</td>
            <td>${foodItem.pricePromotion}</td>
            <td>${statusFormat}</td>
            <td>
              <button onclick="handleEdit('${foodItem.id}')" class="btn btn-info" data-toggle="modal" data-target="#exampleModal">Edit</button>
              <button onclick="handleDelete('${foodItem.id}')" class="btn btn-danger">Delete</button>
            </td>
        </tr>
    `;
  }
  getId("tbodyFood").innerHTML = contentHTML;
}

/**
 * Cap nhat mon an
 * 1. Dom tới các thẻ input để lấy dữ liệu mới
 * 2. Tạo đối tượng foodUpdate từ lớp đối tượng FoodMange
 * 3. Tính giá khuyến mãi
 */
getId("btnCapNhat").onclick = function () {
  const food = getInfoFood();
  foodManage.updateFoodById(food);
  renderListFood(foodManage.arrFood);
  setLocalStorage();
  // close modal
  document.getElementsByClassName("close")[0].click();
};

/**
 * Sửa món ăn => lấy thông tin chi tiết món ăn => show ra ngoài modal
 */
function handleEdit(id) {
  // Ẩn nút "Thêm"
  getId("btnThemMon").style.display = "none";
  getId("btnCapNhat").style.display = "block";

  // update title model header
  getId("exampleModalLabel").innerHTML = "Edit Food";

  const food = foodManage.getFoodById(id);
  // DOM tới các thẻ input => show data từ food
  getId("foodID").value = food.id;
  // Disable input #foodID
  getId("foodID").disabled = true;

  getId("tenMon").value = food.name;
  getId("loai").value = food.type;
  getId("giaMon").value = food.price;
  getId("khuyenMai").value = food.promotion;
  getId("tinhTrang").value = food.status;
  getId("hinhMon").value = food.image;
  getId("moTa").value = food.description;
}
window.handleEdit = handleEdit;

function handleDelete(id) {
  foodManage.deleteFood(id);
  // gọi lại renderListFood
  renderListFood(foodManage.arrFood);
  // cập nhật lại localStorage
  setLocalStorage();
}

/**
 * Khai báo handleDelete với window
 */
window.handleDelete = handleDelete;

/**
 * hàm này lưu dữ liệu xuống localStorage
 * key: Đặt tên mà lưu xuống
 * value: dữ liệu cần lưu
 */
function setLocalStorage() {
  // convert arrFood => string
  const dataString = JSON.stringify(foodManage.arrFood);
  localStorage.setItem("LIST_FOOD", dataString);
}

/**
 * Hàm lấy data từ localStorage
 */
function getLocalStorage() {
  const dataString = localStorage.getItem("LIST_FOOD");
  // convert dataString to JSON
  const data = JSON.parse(dataString);
  // populate arrFood
  foodManage.arrFood = data;
  renderListFood(foodManage.arrFood);
}

getLocalStorage();

/**
 * Add Food
 */
const btnThemMon = getId("btnThemMon");
btnThemMon.onclick = function () {
  const food = getInfoFood();

  if (!food) return;

  // Thêm food vào arrFood
  foodManage.addFood(food);

  renderListFood(foodManage.arrFood);

  // lưu arrFood xuống localStorage
  setLocalStorage();

  // close modal
  // document.getElementsByClassName("close")[0].click();
};

/**
 * Button mở modal => thêm món
 */
getId("btnThem").onclick = function () {
  // Ẩn nút "Cập nhật"
  getId("btnCapNhat").style.display = "none";
  // Hiện "Them"
  getId("btnThemMon").style.display = "block";

  // enable input "foodID"
  getId("foodID").disabled = false;

  // update title model header
  getId("exampleModalLabel").innerHTML = "Add Food";

  // rest form
  getId("foodForm").reset();
};

/**
 * Filter food
 */
getId("selLoai").addEventListener("change", function () {
  // lấy giá trị dc chọn
  const type = getId("selLoai").value;
  const arrFilterd = foodManage.filterFood(type);
  renderListFood(arrFilterd);
});
