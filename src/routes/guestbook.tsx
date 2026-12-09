import Window from '../components/Window';
import Guestbook from "../components/guestbook/Guestbook";
import Messages from "../components/guestbook/Messages";

export function meta() {
  return [{ title: "Guestbook - Sidequests" }];
}

function GuestbookPage() {
  return (
    <>
      <Window
      icon='󱧌 '
      title='Guestbook.html' 
      content={
          <div>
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