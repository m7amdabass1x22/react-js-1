import { useRef, useState } from "react";
import { MdDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import { IoAdd } from "react-icons/io5";
import { FaRegSave } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

export default function App() {
  const PhoneName = useRef();
  const PhonePrice = useRef();
  const PhoneQty = useRef();
  const editPhonename =useRef();
  const editPhonePrice = useRef();
  const editPhoneQty =useRef()

  const [phones, setPhones] = useState([
    { name: "iPhone x", price: 450, qty: 3 },
    { name: "iPhone 11", price: 550, qty: 5 },
    { name: "iPhone 12", price: 600, qty: 6 },
    { name: "iPhone 13", price: 650, qty: 9 },
  ]);
  const addNewPhone = () => {
    let newPhone = {
      name: PhoneName.current.value,
      price: +PhonePrice.current.value,
      qty: +PhoneQty.current.value,
    };
    let copy = [...phones];
    copy.push(newPhone);
    setPhones(copy);
    document.getElementById("my_modal_1").close();
    toast.success("New item added successfully!");
    PhoneName.current.value = "";
    PhonePrice.current.value = "";
    PhoneQty.current.value = "";
  };

  const [phoneIndexToEdit, setPhoneIndexToEdit] = useState(null);

  const removePhone = (index) => {
    let deleteconfirm = confirm("Are you sure to delete this item?");
    if (deleteconfirm) {
      let copy = [...phones];
      copy.splice(index, 1);
      setPhones(copy);
      toast.success("Item deleted successfully!");
    } else {
      toast.error("Item deletion cancelled!");
    }
  };

  const saveEdits = (index) => {
    let copy = [...phones];
    let newEditPhone = {
      name: editPhonename.current.value ,
      price: +editPhonePrice.current.value,
      qty: +editPhoneQty.current.value,
    };
    copy[phoneIndexToEdit] = newEditPhone;
    setPhones(copy);
    document.getElementById("my_modal_2").close();
    toast.success("New item added successfully!");
    editPhonename.current.value = "";
    editPhonePrice.current.value = "";
    editPhoneQty.current.value = "";
  };
  return (
    <div className="w-full h-dvh flex flex-col  items-center gap-5">
      <Toaster />
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box flex flex-col gap-3">
          <h3 className="font-bold text-lg">Add new item</h3>
          <input
            ref={PhoneName}
            className="input w-full"
            type="text"
            placeholder="enter new item name"
          />
          <input
            ref={PhonePrice}
            className="input w-full"
            type="text"
            placeholder="enter new item price"
          />
          <input
            ref={PhoneQty}
            className="input w-full"
            type="text"
            placeholder="enter new item Qty"
          />
          <button className="btn btn-success w-20 ml-96 " onClick={addNewPhone}>
            <FaRegSave className="w-5 h-5 hover: translate-transform   duration-300 hover:text-white hover:font-bold  " />
          </button>
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
            </form>
          </div>
        </div>
      </dialog>

      <dialog id="my_modal_2" className="modal">
        <div className="modal-box flex flex-col gap-3">
          <h3 className="font-bold text-lg">Edit item</h3>
          <input
            ref={editPhonename}
            className="input w-full"
            type="text"
            placeholder="enter new phone name"
          />
          <input
            ref={editPhonePrice}
            className="input w-full"
            type="text"
            placeholder="enter new phone price"
          />
          <input
            ref={editPhoneQty}
            className="input w-full"
            type="text"
            placeholder="enter new phone Qty"
          />
          <button className="btn btn-success w-20 ml-96 " onClick={saveEdits}>
            <FaRegSave className="w-5 h-5 hover: translate-transform   duration-300 hover:text-white hover:font-bold  " />
          </button>
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
            </form>
          </div>
        </div>
      </dialog>

      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>item name</th>
            <th>item price</th>
            <th>item Qty</th>
            <th>item total</th>
            <th className="w-50">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {phones.map((el, index) => {
            return (
              <tr key={index}>
                <th>{index + 1}</th>
                <th>{el.name}</th>
                <th>{el.price + `` + `$`}</th>
                <th>{el.qty}</th>
                <th>{el.price * el.qty}</th>
                <th className="flex justify-between px-8 gap-3">
                  <button
                    className="btn bg-red-500 hover:bg-red-700 hover:w-15 transition-transform duration-300 ease-in-out hover:scale-110 "
                    onClick={() => {
                      removePhone(index);
                    }}
                  >
                    <MdDelete className="w-5 h-5" />
                  </button>
                  <button
                    className="btn bg-warning hover:bg-yellow-800 hover:w-15 transition-transform duration-300 ease-in-out hover:scale-110"
                    onClick={() => {
                      let phone = phones[index];
                      editPhonename.current.value = phone.name;
                      editPhonePrice.current.value = phone.price;
                      editPhoneQty.current.value = phone.qty;
                      document.getElementById("my_modal_2").showModal();
                      setPhoneIndexToEdit(index);
                    }}
                  >
                    <MdEdit className="w-6 h-6 " />
                  </button>
                </th>
              </tr>
            );
          })}
        </tbody>
      </table>
      <button
        className="btn w-16 h-16 bg-info rounded-full fixed right-10 bottom-10 hover:bg-cyan-300  transition-transform duration-300
           group-hover:rotate-180 "
        onClick={() => document.getElementById("my_modal_1").showModal()}
      >
        <IoAdd className="w-10 h-10  hover: translate-transform hover:rotate-180 hover:scale-110 duration-1000 hover:text-black hover:font-bold" />
      </button>
    </div>
  );
}
