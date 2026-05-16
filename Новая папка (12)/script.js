let bobo= prompt("U yerda kim bor?")

if (bobo == "Xojiakbar") {

    let ibo = prompt("Parol?")

    if (ibo == "xoji1111") {
        alert("Qalesan Xoji")
    } else if (ibo == null || ibo == "") {
        alert("Bor yoqol yozmasen!")
    } else {
        alert("Noto'g'ri parol")
    }

} else if (bobo == null || bobo == "") {
    alert("Bekor qilindi")
} else {
    alert("Buyoga faqat Xoji krolidi!")
}
