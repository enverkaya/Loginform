const input = document.getElementById("password"); //id="password" olan input elementini seçer
const toggle = document.getElementById("togglePassword");//id="toggle password olan butonu seçer"


toggle.addEventListener("click", () => { //fonskion tanımlıyor yani şifrei gizle göster fonksiyonu
  const isPassword = input.type === "password";// input'un türü şu anda "password" mü diye kontrol eder (true/false döner)
  input.type = isPassword ? "text" : "password";
  // eğer şu anda "password" ise "text" yap (şifreyi göster)
  // değilse "password" yap (şifreyi gizle)

  toggle.className = isPassword
    ? "ri-eye-fill toggle-password"
    : "ri-eye-off-fill toggle-password";
    // eğer şifre görünürse ikon "açık göz" olur (ri-eye-fill)
  // eğer şifre gizlenirse ikon "kapalı göz" olur (ri-eye-off-fill)
});
