import wip from '../assets/workinprogress.png'
import Window from './Window'

export default function WIP() {
  return (
    <Window
      icon='󰷳 '
      title='WIP.png' 
      content={
        <img src={wip} alt="Work in progress" width="250px" />
      }
    >
    </Window>
  );
}