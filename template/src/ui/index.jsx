import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'

export function ControlsHint () {
  const { t } = useTranslation()

  return (
    <p className='absolute inset-x-4 bottom-5 mx-auto w-fit rounded-lg bg-slate-950/85 px-4 py-2 text-center text-sm text-slate-100'>
      {t('scene.controls')}
    </p>
  )
}

export function Ui ({ children }) {
  return createPortal(
    <div className='pointer-events-none fixed inset-0 z-10'>
      {children}
    </div>,
    document.getElementById('ui-root')
  )
}
