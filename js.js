function checkSignup(){

let id = document.getElementById("userid").value;
let pw = document.getElementById("pw").value;
let pwcheck = document.getElementById("pwcheck").value;
let name = document.getElementById("username").value;

// 아이디 빈칸 검사
if(id == ""){
    alert("아이디를 입력하세요.");
    return;
}

// 아이디 길이 검사
if(id.length < 4){
    alert("아이디는 4자 이상 입력하세요.");
    return;
}

// 비밀번호 빈칸 검사
if(pw == ""){
    alert("비밀번호를 입력하세요.");
    return;
}

// 비밀번호 길이 검사
if(pw.length < 4){
    alert("비밀번호는 4자 이상 입력하세요.");
    return;
}

// 비밀번호 확인 빈칸 검사
if(pwcheck == ""){
    alert("비밀번호 확인을 입력하세요.");
    return;
}

// 비밀번호 일치 검사
if(pw != pwcheck){
    alert("비밀번호가 일치하지 않습니다.");
    return;
}

// 이름 빈칸 검사
if(name == ""){
    alert("이름을 입력하세요.");
    return;
}

alert("회원가입 완료!");
location.href = "main.html";
}




function checkLogin(){

let id = document.getElementById("loginid").value;
let pw = document.getElementById("loginpw").value;

// 아이디 빈칸 검사
if(id == ""){
    alert("아이디를 입력하세요.");
    return;
}

// 아이디 길이 검사
if(id.length < 4){
    alert("아이디는 4자 이상 입력하세요.");
    return;
}

// 비밀번호 빈칸 검사
if(pw == ""){
    alert("비밀번호를 입력하세요.");
    return;
}

// 비밀번호 길이 검사
if(pw.length < 4){
    alert("비밀번호는 4자 이상 입력하세요.");
    return;
}

if(id == "admin" && pw == "1234"){
    alert("로그인 성공!");
    location.href = "main.html";
}
else{
    alert("아이디 또는 비밀번호가 틀렸습니다.");
}
}