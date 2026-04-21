import muteIcon from '/src/assets/mute.png'
import unmuteIcon from '/src/assets/unmute.png'

interface MuteButtonProps {
  isMuted: boolean
  toggleMute: () => void
}

const MuteButton = ({ isMuted, toggleMute }: MuteButtonProps) => {
  return (
    <span
      className="mute-container"
      onClick={toggleMute}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          toggleMute()
        }
      }}
      role="button"
      tabIndex={0}
    >
      <img className="mute-button" src={isMuted ? muteIcon : unmuteIcon} alt={isMuted ? 'Mute' : 'Unmute'} />
    </span>
  )
}

export default MuteButton
