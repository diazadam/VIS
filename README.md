# Visual Intelligence Suite for E-Commerce

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=google-gemini&logoColor=white)](https://ai.google.dev/)

An AI-powered toolkit for e-commerce visuals. Enhance product photos, generate mockups, analyze competitor imagery, and create SEO-friendly alt text to elevate your online store's presentation and accessibility.

![Visual Intelligence Suite Demo](https://storage.googleapis.com/aistudio-hosting/readme-assets/visual-intelligence-suite-demo.gif)

## ✨ Features

-   **🤖 AI Photo Enhancer**: Automatically improve product photos by adjusting brightness and contrast, or remove the background with a single click.
-   **🖼️ Mockup Generator**: Create stunning lifestyle and staging photos. Place your product in any scene you can imagine.
-   **📈 Competition Visual Analysis**: (with Etsy API simulation) See how your product photos stack up against top sellers. Get actionable AI insights to improve your visual merchandising.
-   **✍️ Alt Text Generator**: Instantly create accessibility-compliant and SEO-friendly descriptions for your product images.

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have [Node.js](https://nodejs.org/) (v18 or later) and a package manager like `npm` or `yarn` installed on your system.

### 1. Clone the Repository

First, clone this repository to your local machine:

```bash
git clone https://github.com/your-username/visual-intelligence-suite.git
cd visual-intelligence-suite
```

### 2. Install Dependencies

Install the necessary project dependencies:

```bash
npm install
```

### 3. Configure Your Gemini API Key

This application uses the Google Gemini API to power its AI features. You'll need to get your own API key to run it.

**How to get your API key:**

1.  Go to [Google AI Studio](https://aistudio.google.com/app/apikey).
2.  Click the **"Create API key in new project"** button.
3.  Copy your newly generated API key. It will look something like `AIzaSy...`.

**How to configure your key:**

1.  In the root of the project, create a new file named `.env`.
2.  Copy the contents of the `.env.example` file into your new `.env` file.
3.  Paste your API key into the `.env` file. It should look like this:

    ```
    # .env
    API_KEY=AIzaSy...YOUR_API_KEY_HERE...
    ```

The application is now configured to use your personal Gemini API key.

### 4. Run the Development Server

Start the development server to see the application in action:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) (or the URL provided in your terminal) in your browser.

## 🛠️ How It Works

This suite leverages various capabilities of the Google Gemini family of models:

-   **Photo Enhancement & Mockups**: Uses the `gemini-2.5-flash-image` model, which excels at multimodal understanding and image generation (in-painting and out-painting), to edit and create new visual contexts for your products.
-   **Competition Analysis**: The powerful `gemini-2.5-pro` model receives your product image along with competitor images and a detailed prompt asking it to act as a visual merchandising expert, providing structured, actionable feedback.
-   **Alt Text Generation**: The fast and efficient `gemini-2.5-flash` model analyzes the product image to generate concise, descriptive alt text perfect for SEO and accessibility.

## 🤝 Contributing

Contributions are welcome! Please read the `CONTRIBUTING.md` file for details on our code of conduct and the process for submitting pull requests.

## 📄 License

This project is licensed under the MIT License - see the `LICENSE` file for details.
