// 1. Khai báo các biến và selectors
      const nameInput = document.getElementById('product-name-input');
      const priceInput = document.getElementById('product-price-input');
      const addBtn = document.getElementById('add-product-btn');
      const updateBtn = document.getElementById('update-product-btn');
      const cancelBtn = document.getElementById('cancel-btn');
      const tableBody = document.getElementById('table-body');
      
      let currentEditingRow = null; // Biến lưu dòng đang sửa
      let lastId = 1; // Biến đếm ID (bắt đầu từ 1 vì đã có mẫu sẵn)

      // Hàm format tiền tệ
      const formatCurrency = (num) => new Intl.NumberFormat('vi-VN').format(num);

      // --- HÀM 1: ADD PRODUCT ---
      function addProduct() {
        const name = nameInput.value.trim();
        const price = priceInput.value.trim();

        if (!name || !price) {
          alert("Vui lòng nhập đủ thông tin!");
          return;
        }

        lastId++;
        const newRow = document.createElement('tr');
        newRow.className = "border-b hover:bg-gray-50";
        newRow.innerHTML = `
            <td class="p-3">${lastId}</td>
            <td class="product-name p-3 font-medium">${name}</td>
            <td class="product-price p-3" data-price="${price}">${formatCurrency(price)}</td>
            <td class="p-3 flex gap-2">
                <button class="edit-btn bg-yellow-400 text-white px-3 py-1 rounded text-sm hover:bg-yellow-500">Sửa</button>
                <button class="delete-btn bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">Xóa</button>
            </td>
        `;
        
        // Thêm row mới vào bảng
        tableBody.appendChild(newRow);
        
        // Reset form
        nameInput.value = '';
        priceInput.value = '';
        nameInput.focus();
      }

      // --- HÀM 2: PREPARE EDIT (Chuẩn bị sửa) ---
      function handleEditClick(btn) {
        // YÊU CẦU: Dùng closest để lấy dòng cha
        const row = btn.closest('tr');
        
        // Lấy dữ liệu từ dòng đó
        const name = row.querySelector('.product-name').textContent;
        // Lấy giá trị gốc từ attribute data-price (để tránh lỗi format dấu chấm)
        const price = row.querySelector('.product-price').getAttribute('data-price');

        // Đẩy dữ liệu lên input
        nameInput.value = name;
        priceInput.value = price;
        currentEditingRow = row; // Lưu lại dòng đang sửa

        // Đổi hiển thị nút bấm
        addBtn.classList.add('hidden');
        updateBtn.classList.remove('hidden');
        cancelBtn.classList.remove('hidden');
      }

      // --- HÀM 3: UPDATE PRODUCT ---
      function updateProduct() {
        if (!currentEditingRow) return;

        const name = nameInput.value.trim();
        const price = priceInput.value.trim();

        if (!name || !price) {
            alert("Vui lòng nhập đủ thông tin!");
            return;
        }

        // Cập nhật lại giao diện cho dòng đang lưu
        currentEditingRow.querySelector('.product-name').textContent = name;
        const priceCell = currentEditingRow.querySelector('.product-price');
        priceCell.textContent = formatCurrency(price);
        priceCell.setAttribute('data-price', price); // Cập nhật lại data gốc

        resetFormState();
      }

      // --- HÀM 4: DELETE PRODUCT ---
      function deleteProduct(btn) {
        if (confirm("Bạn chắc chắn muốn xóa?")) {
            // YÊU CẦU: Dùng closest
            const row = btn.closest('tr');
            row.remove();
            
            // Nếu xoá đúng dòng đang sửa thì reset form
            if (row === currentEditingRow) {
                resetFormState();
            }
        }
      }

      // Hàm phụ: Reset form về trạng thái thêm mới
      function resetFormState() {
        nameInput.value = '';
        priceInput.value = '';
        currentEditingRow = null;
        
        addBtn.classList.remove('hidden');
        updateBtn.classList.add('hidden');
        cancelBtn.classList.add('hidden');
      }

      // --- GẮN SỰ KIỆN (Event Listeners) ---
      
      // 1. Sự kiện click nút Thêm
      addBtn.addEventListener('click', addProduct);

      // 2. Sự kiện click nút Lưu Thay Đổi
      updateBtn.addEventListener('click', updateProduct);

      // 3. Sự kiện nút Huỷ
      cancelBtn.addEventListener('click', resetFormState);

      // 4. Sự kiện uỷ quyền (Event Delegation) cho bảng
      // Cách này giúp nút Sửa/Xóa hoạt động cho cả dòng mới thêm vào mà không cần gán lại sự kiện
      document.getElementById('product-table').addEventListener('click', function(e) {
        
        // Kiểm tra nếu click vào nút Xóa
        if (e.target.classList.contains('delete-btn')) {
            deleteProduct(e.target);
        }
        
        // Kiểm tra nếu click vào nút Sửa
        if (e.target.classList.contains('edit-btn')) {
            handleEditClick(e.target);
        }
      });
