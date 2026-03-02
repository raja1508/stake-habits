import { Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import { useRouter, type Href } from 'expo-router'
import { appStyles } from '@/constants/app-styles'

interface ButtonProps {
    buttonText: string ,
    variant: VARIANT,
    route: Href,
    onClick? : () => void,
    className? : string,
}

export enum VARIANT  {
    PRIMARY,
    SECONDARY, 
    TERTIARY 
}


const Button = ({ buttonText, variant, route, onClick, className }: ButtonProps) => {
    const router = useRouter()
  return (
    <>
        <TouchableOpacity
        className={className}
          style={variant === VARIANT.PRIMARY ? 
             appStyles.primaryButton: appStyles.secondaryButton}
          onPress={() => {
            onClick?.()
            router.push(route)
          }}
        >
          <Text style={appStyles.buttonText}>
            {buttonText}
          </Text>
        </TouchableOpacity>

    </>
  )
}

export default Button
