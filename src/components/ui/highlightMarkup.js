const highlightTerms = [
  'hardware/software integration',
  'production validation',
  'firmware validation',
  'factory test flows',
  'industrial IoT',
  'smart metering',
  'embedded firmware',
  'real-time dashboards',
  'sensor acquisition',
  'actuator control',
  'hardware debugging',
  'Flash memory',
  'Raspberry Pi',
  'Embedded Linux',
  'Flask',
  'SQLite',
  'Chart.js',
  'STM32',
  'ESP32',
  'ESP8266',
  'NodeMCU',
  'MQTT',
  'MATLAB',
  'Simulink',
  'CRC32',
  'RF/W-MBus',
  'STPM33',
  'HSE/RTC',
  'UART',
  'RS485',
  'GPS',
  'CO2',
  'temperature',
  'humidity',
  'pressure',
  'drone',
  'telemetry',
  'monitoring',
  'dashboard',
  'firmware',
  'validation',
  'calibration',
  'systèmes embarqués',
  'logiciel embarqué',
  'validation production',
  'tests production',
  'acquisition capteurs',
  'intégration matériel/logiciel',
  'communication IoT',
  'temps réel',
  'métrologie',
  'débogage matériel',
  'capteurs',
  'télémétrie',
  'données',
  'contrôle',
  'firmware',
  'monitoring',
  'dashboards',
]

export const highlightPattern = new RegExp(
  `(${highlightTerms
    .sort((a, b) => b.length - a.length)
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|')})`,
  'gi',
)

function highlightHtmlText(text, maxHighlights = 1) {
  const regex = new RegExp(highlightPattern.source, highlightPattern.flags)
  let result = ''
  let lastIndex = 0
  let count = 0
  let match = regex.exec(text)

  while (match && count < maxHighlights) {
    result += text.slice(lastIndex, match.index)
    result += `<mark class="text-highlight">${match[0]}</mark>`
    lastIndex = regex.lastIndex
    count += 1
    match = regex.exec(text)
  }

  return count ? `${result}${text.slice(lastIndex)}` : text
}

export function highlightHtml(html) {
  if (typeof html !== 'string') return html

  return html
    .split(/(<[^>]+>)/g)
    .map((part) => (part.startsWith('<') ? part : highlightHtmlText(part)))
    .join('')
}
