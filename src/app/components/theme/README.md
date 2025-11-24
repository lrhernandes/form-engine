# Sistema de Temas (Light/Dark Mode)

Este projeto está configurado com suporte completo a temas light e dark, integrando **Tailwind CSS** e **Material UI**.

## Estrutura

- `theme-context.tsx`: Contexto React para gerenciar o estado do tema
- `mui-theme-provider.tsx`: Provider do Material UI configurado para usar o tema atual
- `theme-toggle.tsx`: Componente de botão para alternar entre temas

## Como Usar

### Usar o hook de tema em componentes

```tsx
'use client'
import { useTheme } from '@/app/components/theme/theme-context'

export function MyComponent() {
  const { mode, toggleTheme, setTheme } = useTheme()
  
  return (
    <div>
      <p>Tema atual: {mode}</p>
      <button onClick={toggleTheme}>Alternar tema</button>
      <button onClick={() => setTheme('dark')}>Tema escuro</button>
      <button onClick={() => setTheme('light')}>Tema claro</button>
    </div>
  )
}
```

### Usar com Tailwind CSS

O tema é controlado pelo atributo `data-theme` no elemento `<html>`. Você pode usar classes do Tailwind com variantes dark:

```tsx
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
  Conteúdo que se adapta ao tema
</div>
```

Ou use as variáveis CSS customizadas:

```css
.my-class {
  background: var(--background);
  color: var(--foreground);
}
```

### Usar com Material UI

Os componentes do Material UI automaticamente seguem o tema configurado através do `MUIThemeProviderWrapper`. Basta usar os componentes normalmente:

```tsx
import { Button, Paper } from '@mui/material'

export function MyComponent() {
  return (
    <Paper>
      <Button variant="contained">Botão</Button>
    </Paper>
  )
}
```

## Funcionalidades

- ✅ Alternância entre temas light e dark
- ✅ Persistência da preferência no localStorage
- ✅ Detecção automática da preferência do sistema (primeira visita)
- ✅ Sincronização entre Tailwind CSS e Material UI
- ✅ Prevenção de flash de conteúdo incorreto (FOUC)
- ✅ Transições suaves entre temas

