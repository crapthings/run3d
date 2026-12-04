import { Scene } from '@/scenes'
import { ControlsHint, Ui } from '@/ui'
import { useTranslation } from 'react-i18next'

export function App () {
  const { t } = useTranslation()

  return (
    <>
      <main className='fixed inset-0 bg-slate-900' aria-label={t('scene.label')}>
        <Scene />
      </main>
      <Ui>
        <ControlsHint />
      </Ui>
    </>
  )
}
