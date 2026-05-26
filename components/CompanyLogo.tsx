'use client'

import React from 'react'
import { getCompanyLogo } from '@/lib/company-logos'

interface CompanyLogoProps {
  symbol: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showName?: boolean
  className?: string
}

const sizePixels = {
  sm: 24,
  md: 32,
  lg: 40,
  xl: 48,
}

const textSizeClass = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
  xl: 'text-lg',
}

export function CompanyLogo({
  symbol,
  size = 'md',
  showName = false,
  className = '',
}: CompanyLogoProps) {
  const company = getCompanyLogo(symbol)
  const pixels = sizePixels[size]

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div
        className={`rounded-full flex items-center justify-center font-bold text-white flex-shrink-0`}
        style={{ 
          backgroundColor: company.color,
          width: `${pixels}px`,
          height: `${pixels}px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span className={textSizeClass[size]}>{company.initials}</span>
      </div>
      {showName && <span className="text-sm font-medium truncate">{company.name}</span>}
    </div>
  )
}

export default CompanyLogo
