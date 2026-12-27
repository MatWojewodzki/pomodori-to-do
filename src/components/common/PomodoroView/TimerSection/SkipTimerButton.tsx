import classNames from 'classnames'
import SkipNextIcon from '../../../../assets/icons/skip_next_52dp_000000_FILL0_wght400_GRAD0_opsz48.svg?react'

type SkipTimerButtonProps = {
  onClick?: () => void
  hidden: boolean
}

function SkipTimerButton(props: SkipTimerButtonProps) {
  return (
    <button
      className={classNames(
        'ms-5 p-2 cursor-pointer text-neutral-300',
        'hover:text-white active:text-white',
        'focus:outline-none focus-visible:text-white',
        { hidden: props.hidden }
      )}
      onClick={props.onClick}
      aria-label="Skip timer"
    >
      <SkipNextIcon className="size-13" />
    </button>
  )
}

export default SkipTimerButton
