import Window from '../components/Window';
import Guestbook from "../components/guestbook/Guestbook";
import Messages from "../components/guestbook/Messages";

export function meta() {
  return [{ title: "Guestbook - Sidequests" }];
}

const GUEST_ASCII = [
    '░█▀▀░█░█░█▀▀░█▀▀░▀█▀░█▀▄░█▀█░█▀█░█░█',
    '░█░█░█░█░█▀▀░▀▀█░░█░░█▀▄░█░█░█░█░█▀▄',
    '░▀▀▀░▀▀▀░▀▀▀░▀▀▀░░▀░░▀▀░░▀▀▀░▀▀▀░▀░▀'
].join('\n');

function GuestbookPage() {
  return (
    <>
      <Window
      icon='󱧌 '
      title='Guestbook.html' 
      content={
          <div>
            <pre>{GUEST_ASCII}</pre>
            <Guestbook />
          </div>
        }
      />

      <Window
      icon='󱖉 '
      title='MSN'
      command={false} 
      content={
          <div>
            <Messages />
          </div>
        }
      />
    </>
  );
}

export default GuestbookPage