import classNames from 'classnames'
import SkipNextIcon from '../../../../assets/icons/skip_next_52dp_000000_FILL0_wght400_GRAD0_opsz48.svg?react'
import Tooltip from '../../Tooltip.tsx'

type SkipTimerButtonProps = {
  onClick?: () => void
  hidden: boolean
}

const label = 'Skip timer'

function SkipTimerButton(props: SkipTimerButtonProps) {
  return (
    <Tooltip text={label}>
      <button
        className={classNames(
          'ms-6 p-1 cursor-pointer text-neutral-300',
          'hover:text-white active:text-white',
          'focus:outline-none focus-visible:text-white',
          { hidden: props.hidden }
        )}
        onClick={props.onClick}
        aria-label={label}
      >
        <SkipNextIcon className="size-13" />
      </button>
    </Tooltip>
  )
}

export default SkipTimerButton
