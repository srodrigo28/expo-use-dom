# Esse repositorio é de um modelo de projeto onde configuramos o Tailwind (Para React Native)

## Linguagens:

![Expo](https://img.shields.io/badge/expo-1C1E24?style=for-the-badge&logo=expo&logoColor=#D04A37)

![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

#### Como ficou no o Projeto:

#### 1° Passo:** Crie um projeto em Expo
```
npx create-expo-app@latest --template
```

#### 2° Passo:** Instale as depedências do NativeWind(Tailwind para React Native)
```
npx expo install nativewind tailwindcss react-native-reanimated react-native-safe-area-context
```

#### 3° Passo:** Configuração Tailwind CSS
 - Primeiro crie o arquivo `tailwind.config.ts`
    ```
    npx tailwindcss init
    ```

 - No arquivo: `tailwind.config.ts`
    ```
        /** @type {import('tailwindcss').Config} */
        module.exports = {
            content: ["./src/**/*.{js,jsx,ts,tsx}"],
            presets: [require("nativewind/preset")],
            theme: {
                extend: {},
            },
            plugins: [],
        }
    ```

#### 4° Passo:** Configurando o NativeWind no arquivo `./src/styles/global.css`
```
@tailwind base;
@tailwind components;
@tailwind utilities;
```

#### 5° Passo:** Configuração do arquivo `./babel.config.js`

```
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
  };
};
```

> NÃO SE ESQUEÇA QUE O ARQUIVO `babel.config.js` DEVE SER CRIADO NO DIRETÓRIO RAÍZ

#### 6° Passo:** Crie e Modifique o arquivo `./metro.config.js`

```
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, { input: "./src/styles/global.css" });
```

#### 7° Passo:** Crie o arquivo: `app.json`
* app.json
```
{
  "expo": {
    "name": "app2",
    "slug": "app2",
    "plugins": ["expo-router"],
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "newArchEnabled": true,
    "splash": {
      "image": "./assets/splash-icon.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "edgeToEdgeEnabled": true
    },
    "web": {
      "favicon": "./assets/favicon.png"
    }
  }
}

```
> expo-router

```
npm install expo-router
```


#### 8 Passo:** Crie o arquivo `src/App.tsx`
```
import "./styles/global.css"
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
     <View className="flex-1 items-center justify-center bg-blue-500">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

```

#### 9° Passo:** Rodando o projeto
 - Rodar no navegador
    ```
      npx expo install react-dom react-native-web
    ```

  - Agora é só rodar o projeto
    ```
      npm start
          ou
      npx expo start
    ```

#### Link da Documentação:
```
https://www.nativewind.dev/getting-started/expo-router
```

#### Use Dom:
```
https://docs.expo.dev/guides/dom-components/#features
```