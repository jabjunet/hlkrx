// Firebase 로그인 도우미(/__/auth/*)를 jabjunet.firebaseapp.com으로
// 투명 프록시한다. 브라우저 주소는 rtede.com 그대로 남는다(302 아님).
// 이 파일이 먼저 라이브에 올라가고, Google OAuth 클라이언트에
// https://rtede.com/__/auth/handler 리디렉션 URI가 추가된 뒤에야
// authDomain을 rtede.com으로 바꿔도 로그인이 깨지지 않는다.
const FIREBASE_AUTH_HOST = "jabjunet.firebaseapp.com";

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.pathname.startsWith("/__/auth/")) {
    url.protocol = "https:";
    url.hostname = FIREBASE_AUTH_HOST;
    url.port = "";
    const upstream = new Request(url.toString(), context.request);
    return fetch(upstream, { redirect: "manual" });
  }
  return context.next();
}
