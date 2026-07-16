import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { loginService } from "./slice";

export default function Auth() {
  const state = useSelector((state) => state.authReducer);
  const dispatch = useDispatch();
  // lấy thông tin ng` dùng nhập
  const [user, setUser] = useState({
    taiKhoan: "",
    matKhau: "",
  });

  const [validation, setValidation] = useState({
    taiKhoan: "",
    matKhau: "",
  });

  const handleOnchange = (event) => {
    const { name, value } = event.target;
    console.log(name, value);
    setUser({
      ...user, // copy lai user
      [name]: value,
    });
  };
  //   const handleOnchangePw = (event) => {
  //     const value = event.target.value;
  //     setUser({
  //       ...user, // copy lai user
  //       matKhau: value,
  //     });
  //   };

  const handleLogin = (event) => {
    // chặn reload trang
    event.preventDefault();
    // goi len server de dang nhap
    dispatch(loginService(user));
  };
  const handleValidation = (event) => {
    const { name, value } = event.target;
    console.log(name);
    let mess = "";
    if (value.trim() === "") {
      mess = `Vui long nhap ${name}`;
    }
    setValidation({
      ...validation,
      [name]: mess,
    });
  };

  const renderAlert = (content) => {
    return (
      <div
        className="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
        role="alert"
      >
        {content}
      </div>
    );
  };

  const disabled = !user.taiKhoan || !user.matKhau;

  if (state.loading) return <p>Loading....</p>;
  return (
    <form onSubmit={handleLogin} className="max-w-sm mx-auto">
      {state.error && renderAlert(state.error.response.data.content)}
      <div className="mb-5">
        <label className="block mb-2.5 text-sm font-medium text-heading">
          Tài khoản
        </label>
        <input
          name="taiKhoan"
          onChange={handleOnchange}
          onBlur={handleValidation}
          type="text"
          className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
        />
        {validation.taiKhoan && renderAlert(validation.taiKhoan)}
      </div>
      <div className="mb-5">
        <label
          htmlFor="password"
          className="block mb-2.5 text-sm font-medium text-heading"
        >
          Mật khẩu
        </label>
        <input
          name="matKhau"
          onChange={handleOnchange}
          onBlur={handleValidation}
          type="password"
          id="password"
          className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
        />
        {validation.matKhau && renderAlert(validation.matKhau)}
      </div>
      <button
        disabled={disabled}
        type="submit"
        className=" disabled:bg-gray-300 text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
      >
        Login
      </button>
    </form>
  );
}
