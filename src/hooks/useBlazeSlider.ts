import { useEffect, useRef } from 'react'
import BlazeSlider from 'blaze-slider'
import type { BlazeConfig } from 'blaze-slider'

// PDF'te verilen useBlazeSlider hook'u.
// blaze-slider'ın kendi React implementasyonu sorunlu çalıştığı için bunu kullanıyoruz.
// sliderElRef -> slider'ın bağlanacağı DOM elemanına verilir.
export function useBlazeSlider(config?: BlazeConfig) {
  const sliderRef = useRef<BlazeSlider | null>(null)
  const sliderElRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    // Henüz oluşturulmadıysa ve DOM elemanı hazırsa slider'ı başlat
    if (
      typeof window !== 'undefined' &&
      !sliderRef.current &&
      !!sliderElRef.current
    ) {
      const blazeSlider = new BlazeSlider(sliderElRef.current, config)
      sliderRef.current = blazeSlider
    }
    // eslint-disable-next-line
  }, [])

  return { sliderElRef, sliderRef }
}
