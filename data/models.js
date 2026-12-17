// Synced from Handy upstream catalog
// Source: https://raw.githubusercontent.com/cjpais/Handy/main/src-tauri/src/catalog/catalog.json
// generated_at: 2026-07-23T10:15:59+00:00
// model_count: 67
window.HANDY_MODELS = [
  {
    "id": "handy-computer/parakeet-unified-en-0.6b-gguf",
    "slug": "parakeet-unified-en-0.6b",
    "name": "Parakeet Unified EN 0.6B",
    "architecture": "parakeet",
    "family": "parakeet",
    "parameters": "0.6B",
    "description": "Fast, accurate live English transcription",
    "base_model": "nvidia/parakeet-unified-en-0.6b",
    "license": "cc-by-4.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": true,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 79,
    "accuracy_score": 90,
    "files": [
      {
        "filename": "parakeet-unified-en-0.6b-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 455.2
      },
      {
        "filename": "parakeet-unified-en-0.6b-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 515.7
      },
      {
        "filename": "parakeet-unified-en-0.6b-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 574.3
      },
      {
        "filename": "parakeet-unified-en-0.6b-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 697.5
      },
      {
        "filename": "parakeet-unified-en-0.6b-F16.gguf",
        "quant": "F16",
        "size_mb": 1181.7
      },
      {
        "filename": "parakeet-unified-en-0.6b-F32.gguf",
        "quant": "F32",
        "size_mb": 2358.7
      }
    ],
    "default_quant": "Q8_0",
    "recommended": true,
    "recommended_rank": 1,
    "huggingface_url": "https://huggingface.co/handy-computer/parakeet-unified-en-0.6b-gguf"
  },
  {
    "id": "handy-computer/nemotron-3.5-asr-streaming-0.6b-gguf",
    "slug": "nemotron-3.5-asr-streaming-0.6b",
    "name": "Nemotron Streaming 3.5",
    "architecture": "parakeet",
    "family": "nemotron",
    "parameters": "0.6B",
    "description": "Live multilingual transcription across 28 languages",
    "base_model": "nvidia/nemotron-3.5-asr-streaming-0.6b",
    "license": "other",
    "language_count": 28,
    "languages": [
      "en",
      "es",
      "fr",
      "it",
      "pt",
      "nl",
      "de",
      "tr",
      "ru",
      "ar",
      "hi",
      "ja",
      "ko",
      "vi",
      "uk",
      "pl",
      "sv",
      "cs",
      "nb",
      "da",
      "bg",
      "fi",
      "hr",
      "sk",
      "zh",
      "hu",
      "ro",
      "et"
    ],
    "capabilities": {
      "streaming": true,
      "translate": false,
      "lang_detect": true,
      "timestamps": "token"
    },
    "speed_score": 84,
    "accuracy_score": 82,
    "files": [
      {
        "filename": "nemotron-3.5-asr-streaming-0.6b-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 472.9
      },
      {
        "filename": "nemotron-3.5-asr-streaming-0.6b-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 533.7
      },
      {
        "filename": "nemotron-3.5-asr-streaming-0.6b-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 592.6
      },
      {
        "filename": "nemotron-3.5-asr-streaming-0.6b-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 716.3
      },
      {
        "filename": "nemotron-3.5-asr-streaming-0.6b-F16.gguf",
        "quant": "F16",
        "size_mb": 1218.6
      },
      {
        "filename": "nemotron-3.5-asr-streaming-0.6b-F32.gguf",
        "quant": "F32",
        "size_mb": 2434.0
      }
    ],
    "default_quant": "Q8_0",
    "recommended": true,
    "recommended_rank": 2,
    "huggingface_url": "https://huggingface.co/handy-computer/nemotron-3.5-asr-streaming-0.6b-gguf"
  },
  {
    "id": "handy-computer/canary-180m-flash-gguf",
    "slug": "canary-180m-flash",
    "name": "Canary 180M Flash",
    "architecture": "canary",
    "family": "canary",
    "parameters": "180M",
    "description": "Tiny and instant, runs well on any hardware",
    "base_model": "nvidia/canary-180m-flash",
    "license": "cc-by-4.0",
    "language_count": 4,
    "languages": [
      "en",
      "de",
      "es",
      "fr"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 98,
    "accuracy_score": 88,
    "files": [
      {
        "filename": "canary-180m-flash-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 132.8
      },
      {
        "filename": "canary-180m-flash-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 151.4
      },
      {
        "filename": "canary-180m-flash-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 168.1
      },
      {
        "filename": "canary-180m-flash-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 208.3
      },
      {
        "filename": "canary-180m-flash-F16.gguf",
        "quant": "F16",
        "size_mb": 364.0
      },
      {
        "filename": "canary-180m-flash-F32.gguf",
        "quant": "F32",
        "size_mb": 721.5
      }
    ],
    "default_quant": "Q8_0",
    "recommended": true,
    "recommended_rank": 3,
    "huggingface_url": "https://huggingface.co/handy-computer/canary-180m-flash-gguf"
  },
  {
    "id": "handy-computer/cohere-transcribe-03-2026-gguf",
    "slug": "cohere-transcribe-03-2026",
    "name": "Cohere Transcribe",
    "architecture": "cohere_asr",
    "family": "cohere",
    "parameters": "2.0B",
    "description": "Highest accuracy, 14 languages, slower",
    "base_model": "CohereLabs/cohere-transcribe-03-2026",
    "license": "apache-2.0",
    "language_count": 14,
    "languages": [
      "en",
      "fr",
      "de",
      "es",
      "it",
      "pt",
      "nl",
      "pl",
      "el",
      "ar",
      "ja",
      "zh",
      "vi",
      "ko"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 63,
    "accuracy_score": 92,
    "files": [
      {
        "filename": "cohere-transcribe-03-2026-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 1486.0
      },
      {
        "filename": "cohere-transcribe-03-2026-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 1688.3
      },
      {
        "filename": "cohere-transcribe-03-2026-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 1881.1
      },
      {
        "filename": "cohere-transcribe-03-2026-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 2299.0
      },
      {
        "filename": "cohere-transcribe-03-2026-BF16.gguf",
        "quant": "BF16",
        "size_mb": 3915.1
      },
      {
        "filename": "cohere-transcribe-03-2026-F16.gguf",
        "quant": "F16",
        "size_mb": 3916.4
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": true,
    "recommended_rank": 4,
    "huggingface_url": "https://huggingface.co/handy-computer/cohere-transcribe-03-2026-gguf"
  },
  {
    "id": "handy-computer/whisper-medium-gguf",
    "slug": "whisper-medium",
    "name": "Whisper Medium",
    "architecture": "whisper",
    "family": "whisper",
    "parameters": "764M",
    "description": "Broadest language, but may run a bit slow",
    "base_model": "openai/whisper-medium",
    "license": "apache-2.0",
    "language_count": 99,
    "languages": [
      "en",
      "zh",
      "de",
      "es",
      "ru",
      "ko",
      "fr",
      "ja",
      "pt",
      "tr",
      "pl",
      "ca",
      "nl",
      "ar",
      "sv",
      "it",
      "id",
      "hi",
      "fi",
      "vi",
      "he",
      "uk",
      "el",
      "ms",
      "cs",
      "ro",
      "da",
      "hu",
      "ta",
      "no",
      "th",
      "ur",
      "hr",
      "bg",
      "lt",
      "la",
      "mi",
      "ml",
      "cy",
      "sk",
      "te",
      "fa",
      "lv",
      "bn",
      "sr",
      "az",
      "sl",
      "kn",
      "et",
      "mk",
      "br",
      "eu",
      "is",
      "hy",
      "ne",
      "mn",
      "bs",
      "kk",
      "sq",
      "sw",
      "gl",
      "mr",
      "pa",
      "si",
      "km",
      "sn",
      "yo",
      "so",
      "af",
      "oc",
      "ka",
      "be",
      "tg",
      "sd",
      "gu",
      "am",
      "yi",
      "lo",
      "uz",
      "fo",
      "ht",
      "ps",
      "tk",
      "nn",
      "mt",
      "sa",
      "lb",
      "my",
      "bo",
      "tl",
      "mg",
      "as",
      "tt",
      "haw",
      "ln",
      "ha",
      "ba",
      "jw",
      "su"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": true,
      "timestamps": "segment"
    },
    "speed_score": 42,
    "accuracy_score": 84,
    "files": [
      {
        "filename": "whisper-medium-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 480.7
      },
      {
        "filename": "whisper-medium-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 555.7
      },
      {
        "filename": "whisper-medium-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 618.0
      },
      {
        "filename": "whisper-medium-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 793.0
      },
      {
        "filename": "whisper-medium-F16.gguf",
        "quant": "F16",
        "size_mb": 1470.5
      },
      {
        "filename": "whisper-medium-F32.gguf",
        "quant": "F32",
        "size_mb": 2915.8
      }
    ],
    "default_quant": "Q8_0",
    "recommended": true,
    "recommended_rank": 5,
    "huggingface_url": "https://huggingface.co/handy-computer/whisper-medium-gguf"
  },
  {
    "id": "handy-computer/Voxtral-Mini-4B-Realtime-2602-gguf",
    "slug": "Voxtral-Mini-4B-Realtime-2602",
    "name": "Voxtral Mini 4B Realtime",
    "architecture": "voxtral_realtime",
    "family": "voxtral",
    "parameters": "4.8B",
    "description": "Live multilingual, excellent on powerful machines",
    "base_model": "mistralai/Voxtral-Mini-4B-Realtime-2602",
    "license": "apache-2.0",
    "language_count": 13,
    "languages": [
      "en",
      "fr",
      "es",
      "de",
      "ru",
      "zh",
      "ja",
      "it",
      "pt",
      "nl",
      "ar",
      "hi",
      "ko"
    ],
    "capabilities": {
      "streaming": true,
      "translate": false,
      "lang_detect": true,
      "timestamps": "none"
    },
    "speed_score": 11,
    "accuracy_score": 87,
    "files": [
      {
        "filename": "Voxtral-Mini-4B-Realtime-2602-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 2699.4
      },
      {
        "filename": "Voxtral-Mini-4B-Realtime-2602-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 3129.4
      },
      {
        "filename": "Voxtral-Mini-4B-Realtime-2602-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 3491.4
      },
      {
        "filename": "Voxtral-Mini-4B-Realtime-2602-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 4512.6
      },
      {
        "filename": "Voxtral-Mini-4B-Realtime-2602-BF16.gguf",
        "quant": "BF16",
        "size_mb": 8457.5
      },
      {
        "filename": "Voxtral-Mini-4B-Realtime-2602-F16.gguf",
        "quant": "F16",
        "size_mb": 8467.8
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": 6,
    "huggingface_url": "https://huggingface.co/handy-computer/Voxtral-Mini-4B-Realtime-2602-gguf"
  },
  {
    "id": "handy-computer/parakeet-tdt-0.6b-v3-gguf",
    "slug": "parakeet-tdt-0.6b-v3",
    "name": "Parakeet TDT 0.6B v3",
    "architecture": "parakeet",
    "family": "parakeet",
    "parameters": "0.6B",
    "description": "Fast and accurate. Supports 25 European languages",
    "base_model": "nvidia/parakeet-tdt-0.6b-v3",
    "license": "cc-by-4.0",
    "language_count": 25,
    "languages": [
      "bg",
      "hr",
      "cs",
      "da",
      "nl",
      "en",
      "et",
      "fi",
      "fr",
      "de",
      "el",
      "hu",
      "it",
      "lv",
      "lt",
      "mt",
      "pl",
      "pt",
      "ro",
      "ru",
      "sk",
      "sl",
      "es",
      "sv",
      "uk"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": true,
      "timestamps": "token"
    },
    "speed_score": 79,
    "accuracy_score": 88,
    "files": [
      {
        "filename": "parakeet-tdt-0.6b-v3-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 462.9
      },
      {
        "filename": "parakeet-tdt-0.6b-v3-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 523.5
      },
      {
        "filename": "parakeet-tdt-0.6b-v3-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 582.1
      },
      {
        "filename": "parakeet-tdt-0.6b-v3-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 705.3
      },
      {
        "filename": "parakeet-tdt-0.6b-v3-F16.gguf",
        "quant": "F16",
        "size_mb": 1197.7
      },
      {
        "filename": "parakeet-tdt-0.6b-v3-F32.gguf",
        "quant": "F32",
        "size_mb": 2392.2
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": 7,
    "huggingface_url": "https://huggingface.co/handy-computer/parakeet-tdt-0.6b-v3-gguf"
  },
  {
    "id": "handy-computer/parakeet-tdt-0.6b-v2-gguf",
    "slug": "parakeet-tdt-0.6b-v2",
    "name": "Parakeet TDT 0.6B v2",
    "architecture": "parakeet",
    "family": "parakeet",
    "parameters": "0.6B",
    "description": "English only. The best model for English speakers",
    "base_model": "nvidia/parakeet-tdt-0.6b-v2",
    "license": "cc-by-4.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 85,
    "accuracy_score": 89,
    "files": [
      {
        "filename": "parakeet-tdt-0.6b-v2-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 453.5
      },
      {
        "filename": "parakeet-tdt-0.6b-v2-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 514.0
      },
      {
        "filename": "parakeet-tdt-0.6b-v2-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 572.6
      },
      {
        "filename": "parakeet-tdt-0.6b-v2-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 695.8
      },
      {
        "filename": "parakeet-tdt-0.6b-v2-F16.gguf",
        "quant": "F16",
        "size_mb": 1180.0
      },
      {
        "filename": "parakeet-tdt-0.6b-v2-F32.gguf",
        "quant": "F32",
        "size_mb": 2357.1
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": 8,
    "huggingface_url": "https://huggingface.co/handy-computer/parakeet-tdt-0.6b-v2-gguf"
  },
  {
    "id": "handy-computer/Qwen3-ASR-0.6B-gguf",
    "slug": "Qwen3-ASR-0.6B",
    "name": "Qwen3-ASR 0.6B",
    "architecture": "qwen3_asr",
    "family": "qwen3",
    "parameters": "782M",
    "description": "Excellent multilingual model",
    "base_model": "Qwen/Qwen3-ASR-0.6B",
    "license": "apache-2.0",
    "language_count": 30,
    "languages": [
      "zh",
      "en",
      "yue",
      "ar",
      "de",
      "fr",
      "es",
      "pt",
      "id",
      "it",
      "ko",
      "ru",
      "th",
      "vi",
      "ja",
      "tr",
      "hi",
      "ms",
      "nl",
      "sv",
      "da",
      "fi",
      "pl",
      "cs",
      "fil",
      "fa",
      "el",
      "ro",
      "hu",
      "mk"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": true,
      "timestamps": "none"
    },
    "speed_score": 63,
    "accuracy_score": 87,
    "files": [
      {
        "filename": "Qwen3-ASR-0.6B-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 562.2
      },
      {
        "filename": "Qwen3-ASR-0.6B-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 615.5
      },
      {
        "filename": "Qwen3-ASR-0.6B-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 658.4
      },
      {
        "filename": "Qwen3-ASR-0.6B-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 811.0
      },
      {
        "filename": "Qwen3-ASR-0.6B-BF16.gguf",
        "quant": "BF16",
        "size_mb": 1498.7
      },
      {
        "filename": "Qwen3-ASR-0.6B-F16.gguf",
        "quant": "F16",
        "size_mb": 1506.6
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": 9,
    "huggingface_url": "https://huggingface.co/handy-computer/Qwen3-ASR-0.6B-gguf"
  },
  {
    "id": "handy-computer/Fun-ASR-MLT-Nano-2512-gguf",
    "slug": "Fun-ASR-MLT-Nano-2512",
    "name": "Fun-ASR Nano Multilingual",
    "architecture": "funasr_nano",
    "family": "fun",
    "parameters": "985M",
    "description": "A tiny multilingual model",
    "base_model": "FunAudioLLM/Fun-ASR-MLT-Nano-2512",
    "license": "other",
    "language_count": 31,
    "languages": [
      "zh",
      "en",
      "yue",
      "ja",
      "ko",
      "vi",
      "id",
      "th",
      "ms",
      "tl",
      "ar",
      "hi",
      "bg",
      "hr",
      "cs",
      "da",
      "nl",
      "et",
      "fi",
      "el",
      "hu",
      "ga",
      "lv",
      "lt",
      "mt",
      "pl",
      "pt",
      "ro",
      "sk",
      "sl",
      "sv"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 68,
    "accuracy_score": 89,
    "files": [
      {
        "filename": "Fun-ASR-MLT-Nano-2512-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 531.2
      },
      {
        "filename": "Fun-ASR-MLT-Nano-2512-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 601.9
      },
      {
        "filename": "Fun-ASR-MLT-Nano-2512-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 658.7
      },
      {
        "filename": "Fun-ASR-MLT-Nano-2512-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 850.0
      },
      {
        "filename": "Fun-ASR-MLT-Nano-2512-BF16.gguf",
        "quant": "BF16",
        "size_mb": 1590.3
      },
      {
        "filename": "Fun-ASR-MLT-Nano-2512-F16.gguf",
        "quant": "F16",
        "size_mb": 1590.3
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": 10,
    "huggingface_url": "https://huggingface.co/handy-computer/Fun-ASR-MLT-Nano-2512-gguf"
  },
  {
    "id": "handy-computer/canary-1b-flash-gguf",
    "slug": "canary-1b-flash",
    "name": "Canary 1B Flash",
    "architecture": "canary",
    "family": "canary",
    "parameters": "1B",
    "description": "4-language speech-to-text with translation.",
    "base_model": "nvidia/canary-1b-flash",
    "license": "cc-by-4.0",
    "language_count": 4,
    "languages": [
      "en",
      "de",
      "es",
      "fr"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 83,
    "accuracy_score": 90,
    "files": [
      {
        "filename": "canary-1b-flash-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 645.8
      },
      {
        "filename": "canary-1b-flash-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 733.9
      },
      {
        "filename": "canary-1b-flash-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 817.9
      },
      {
        "filename": "canary-1b-flash-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 999.6
      },
      {
        "filename": "canary-1b-flash-F16.gguf",
        "quant": "F16",
        "size_mb": 1702.9
      },
      {
        "filename": "canary-1b-flash-F32.gguf",
        "quant": "F32",
        "size_mb": 3395.4
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/canary-1b-flash-gguf"
  },
  {
    "id": "handy-computer/canary-1b-v2-gguf",
    "slug": "canary-1b-v2",
    "name": "Canary 1B v2",
    "architecture": "canary",
    "family": "canary",
    "parameters": "1B",
    "description": "25-language speech-to-text with translation.",
    "base_model": "nvidia/canary-1b-v2",
    "license": "cc-by-4.0",
    "language_count": 25,
    "languages": [
      "bg",
      "hr",
      "cs",
      "da",
      "nl",
      "en",
      "et",
      "fi",
      "fr",
      "de",
      "el",
      "hu",
      "it",
      "lv",
      "lt",
      "mt",
      "pl",
      "pt",
      "ro",
      "sk",
      "sl",
      "es",
      "sv",
      "ru",
      "uk"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 81,
    "accuracy_score": 88,
    "files": [
      {
        "filename": "canary-1b-v2-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 701.4
      },
      {
        "filename": "canary-1b-v2-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 797.9
      },
      {
        "filename": "canary-1b-v2-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 888.8
      },
      {
        "filename": "canary-1b-v2-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 1091.3
      },
      {
        "filename": "canary-1b-v2-F16.gguf",
        "quant": "F16",
        "size_mb": 1875.0
      },
      {
        "filename": "canary-1b-v2-F32.gguf",
        "quant": "F32",
        "size_mb": 3739.0
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/canary-1b-v2-gguf"
  },
  {
    "id": "handy-computer/canary-1b-gguf",
    "slug": "canary-1b",
    "name": "Canary 1B",
    "architecture": "canary",
    "family": "canary",
    "parameters": "1B",
    "description": "4-language speech-to-text with translation.",
    "base_model": "nvidia/canary-1b",
    "license": "cc-by-nc-4.0",
    "language_count": 4,
    "languages": [
      "en",
      "de",
      "es",
      "fr"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 67,
    "accuracy_score": 90,
    "files": [
      {
        "filename": "canary-1b-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 695.9
      },
      {
        "filename": "canary-1b-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 798.9
      },
      {
        "filename": "canary-1b-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 890.9
      },
      {
        "filename": "canary-1b-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 1108.9
      },
      {
        "filename": "canary-1b-F16.gguf",
        "quant": "F16",
        "size_mb": 1952.7
      },
      {
        "filename": "canary-1b-F32.gguf",
        "quant": "F32",
        "size_mb": 3896.8
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/canary-1b-gguf"
  },
  {
    "id": "handy-computer/canary-qwen-2.5b-gguf",
    "slug": "canary-qwen-2.5b",
    "name": "Canary-Qwen 2.5B",
    "architecture": "canary_qwen",
    "family": "canary",
    "parameters": "2.5B",
    "description": "English speech-to-text.",
    "base_model": "nvidia/canary-qwen-2.5b",
    "license": "cc-by-4.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 40,
    "accuracy_score": 90,
    "files": [
      {
        "filename": "canary-qwen-2.5b-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 1657.1
      },
      {
        "filename": "canary-qwen-2.5b-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 1891.8
      },
      {
        "filename": "canary-qwen-2.5b-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 2106.4
      },
      {
        "filename": "canary-qwen-2.5b-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 2668.0
      },
      {
        "filename": "canary-qwen-2.5b-BF16.gguf",
        "quant": "BF16",
        "size_mb": 4841.0
      },
      {
        "filename": "canary-qwen-2.5b-F16.gguf",
        "quant": "F16",
        "size_mb": 4841.8
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/canary-qwen-2.5b-gguf"
  },
  {
    "id": "handy-computer/cohere-transcribe-arabic-07-2026-gguf",
    "slug": "cohere-transcribe-arabic-07-2026",
    "name": "Cohere Transcribe",
    "architecture": "cohere_asr",
    "family": "cohere",
    "parameters": "2.0B",
    "description": "2-language speech-to-text.",
    "base_model": "CohereLabs/cohere-transcribe-arabic-07-2026",
    "license": "apache-2.0",
    "language_count": 2,
    "languages": [
      "ar",
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 63,
    "accuracy_score": 48,
    "files": [
      {
        "filename": "cohere-transcribe-arabic-07-2026-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 1486.0
      },
      {
        "filename": "cohere-transcribe-arabic-07-2026-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 1688.3
      },
      {
        "filename": "cohere-transcribe-arabic-07-2026-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 1881.1
      },
      {
        "filename": "cohere-transcribe-arabic-07-2026-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 2299.0
      },
      {
        "filename": "cohere-transcribe-arabic-07-2026-BF16.gguf",
        "quant": "BF16",
        "size_mb": 3915.1
      },
      {
        "filename": "cohere-transcribe-arabic-07-2026-F16.gguf",
        "quant": "F16",
        "size_mb": 3916.4
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/cohere-transcribe-arabic-07-2026-gguf"
  },
  {
    "id": "handy-computer/Fun-ASR-Nano-2512-gguf",
    "slug": "Fun-ASR-Nano-2512",
    "name": "Fun-ASR Nano",
    "architecture": "funasr_nano",
    "family": "fun",
    "parameters": "985M",
    "description": "3-language speech-to-text.",
    "base_model": "FunAudioLLM/Fun-ASR-Nano-2512",
    "license": "other",
    "language_count": 3,
    "languages": [
      "zh",
      "en",
      "ja"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 73,
    "accuracy_score": 89,
    "files": [
      {
        "filename": "Fun-ASR-Nano-2512-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 531.2
      },
      {
        "filename": "Fun-ASR-Nano-2512-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 601.9
      },
      {
        "filename": "Fun-ASR-Nano-2512-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 658.7
      },
      {
        "filename": "Fun-ASR-Nano-2512-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 850.0
      },
      {
        "filename": "Fun-ASR-Nano-2512-BF16.gguf",
        "quant": "BF16",
        "size_mb": 1590.3
      },
      {
        "filename": "Fun-ASR-Nano-2512-F16.gguf",
        "quant": "F16",
        "size_mb": 1590.3
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/Fun-ASR-Nano-2512-gguf"
  },
  {
    "id": "handy-computer/gigaam-v3-ctc-gguf",
    "slug": "gigaam-v3-ctc",
    "name": "GigaAM v3 CTC",
    "architecture": "gigaam",
    "family": "gigaam",
    "parameters": "221M",
    "description": "Russian speech-to-text with token-level timestamps.",
    "base_model": "ai-sage/GigaAM-v3",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "ru"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 98,
    "accuracy_score": 57,
    "files": [
      {
        "filename": "gigaam-v3-ctc-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 173.7
      },
      {
        "filename": "gigaam-v3-ctc-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 195.1
      },
      {
        "filename": "gigaam-v3-ctc-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 215.6
      },
      {
        "filename": "gigaam-v3-ctc-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 259.2
      },
      {
        "filename": "gigaam-v3-ctc-F16.gguf",
        "quant": "F16",
        "size_mb": 428.0
      },
      {
        "filename": "gigaam-v3-ctc-F32.gguf",
        "quant": "F32",
        "size_mb": 842.0
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/gigaam-v3-ctc-gguf"
  },
  {
    "id": "handy-computer/gigaam-v3-e2e-ctc-gguf",
    "slug": "gigaam-v3-e2e-ctc",
    "name": "GigaAM v3 E2E-CTC",
    "architecture": "gigaam",
    "family": "gigaam",
    "parameters": "221M",
    "description": "Russian speech-to-text with token-level timestamps.",
    "base_model": "ai-sage/GigaAM-v3",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "ru"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 98,
    "accuracy_score": 69,
    "files": [
      {
        "filename": "gigaam-v3-e2e-ctc-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 174.0
      },
      {
        "filename": "gigaam-v3-e2e-ctc-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 195.4
      },
      {
        "filename": "gigaam-v3-e2e-ctc-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 215.9
      },
      {
        "filename": "gigaam-v3-e2e-ctc-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 259.5
      },
      {
        "filename": "gigaam-v3-e2e-ctc-F16.gguf",
        "quant": "F16",
        "size_mb": 428.3
      },
      {
        "filename": "gigaam-v3-e2e-ctc-F32.gguf",
        "quant": "F32",
        "size_mb": 842.7
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/gigaam-v3-e2e-ctc-gguf"
  },
  {
    "id": "handy-computer/gigaam-v3-rnnt-gguf",
    "slug": "gigaam-v3-rnnt",
    "name": "GigaAM v3 RNN-T",
    "architecture": "gigaam",
    "family": "gigaam",
    "parameters": "222M",
    "description": "Russian speech-to-text with token-level timestamps.",
    "base_model": "ai-sage/GigaAM-v3",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "ru"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 96,
    "accuracy_score": 58,
    "files": [
      {
        "filename": "gigaam-v3-rnnt-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 174.8
      },
      {
        "filename": "gigaam-v3-rnnt-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 196.2
      },
      {
        "filename": "gigaam-v3-rnnt-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 216.7
      },
      {
        "filename": "gigaam-v3-rnnt-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 260.4
      },
      {
        "filename": "gigaam-v3-rnnt-F16.gguf",
        "quant": "F16",
        "size_mb": 430.2
      },
      {
        "filename": "gigaam-v3-rnnt-F32.gguf",
        "quant": "F32",
        "size_mb": 846.5
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/gigaam-v3-rnnt-gguf"
  },
  {
    "id": "handy-computer/gigaam-v3-e2e-rnnt-gguf",
    "slug": "gigaam-v3-e2e-rnnt",
    "name": "GigaAM v3 E2E-RNN-T",
    "architecture": "gigaam",
    "family": "gigaam",
    "parameters": "223M",
    "description": "Russian speech-to-text with token-level timestamps.",
    "base_model": "ai-sage/GigaAM-v3",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "ru"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 94,
    "accuracy_score": 70,
    "files": [
      {
        "filename": "gigaam-v3-e2e-rnnt-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 175.4
      },
      {
        "filename": "gigaam-v3-e2e-rnnt-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 196.8
      },
      {
        "filename": "gigaam-v3-e2e-rnnt-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 217.4
      },
      {
        "filename": "gigaam-v3-e2e-rnnt-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 261.0
      },
      {
        "filename": "gigaam-v3-e2e-rnnt-F16.gguf",
        "quant": "F16",
        "size_mb": 431.4
      },
      {
        "filename": "gigaam-v3-e2e-rnnt-F32.gguf",
        "quant": "F32",
        "size_mb": 848.9
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/gigaam-v3-e2e-rnnt-gguf"
  },
  {
    "id": "handy-computer/granite-speech-4.1-2b-nar-gguf",
    "slug": "granite-speech-4.1-2b-nar",
    "name": "Granite Speech 4.1 2B NAR",
    "architecture": "granite_speech_nar",
    "family": "granite",
    "parameters": "2.3B",
    "description": "5-language speech-to-text.",
    "base_model": "ibm-granite/granite-speech-4.1-2b-nar",
    "license": "apache-2.0",
    "language_count": 5,
    "languages": [
      "en",
      "fr",
      "de",
      "es",
      "pt"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 37,
    "accuracy_score": 92,
    "files": [
      {
        "filename": "granite-speech-4.1-2b-nar-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 1487.7
      },
      {
        "filename": "granite-speech-4.1-2b-nar-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 1699.5
      },
      {
        "filename": "granite-speech-4.1-2b-nar-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 1885.8
      },
      {
        "filename": "granite-speech-4.1-2b-nar-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 2382.4
      },
      {
        "filename": "granite-speech-4.1-2b-nar-BF16.gguf",
        "quant": "BF16",
        "size_mb": 4305.6
      },
      {
        "filename": "granite-speech-4.1-2b-nar-F16.gguf",
        "quant": "F16",
        "size_mb": 4306.6
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/granite-speech-4.1-2b-nar-gguf"
  },
  {
    "id": "handy-computer/granite-4.0-1b-speech-gguf",
    "slug": "granite-4.0-1b-speech",
    "name": "Granite Speech 4.0 1B",
    "architecture": "granite_speech",
    "family": "granite",
    "parameters": "2.3B",
    "description": "6-language speech-to-text with translation.",
    "base_model": "ibm-granite/granite-4.0-1b-speech",
    "license": "apache-2.0",
    "language_count": 6,
    "languages": [
      "en",
      "fr",
      "de",
      "es",
      "pt",
      "ja"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 31,
    "accuracy_score": 91,
    "files": [
      {
        "filename": "granite-4.0-1b-speech-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 1528.6
      },
      {
        "filename": "granite-4.0-1b-speech-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 1744.9
      },
      {
        "filename": "granite-4.0-1b-speech-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 1931.2
      },
      {
        "filename": "granite-4.0-1b-speech-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 2441.3
      },
      {
        "filename": "granite-4.0-1b-speech-BF16.gguf",
        "quant": "BF16",
        "size_mb": 4417.1
      },
      {
        "filename": "granite-4.0-1b-speech-F16.gguf",
        "quant": "F16",
        "size_mb": 4418.0
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/granite-4.0-1b-speech-gguf"
  },
  {
    "id": "handy-computer/granite-speech-4.1-2b-gguf",
    "slug": "granite-speech-4.1-2b",
    "name": "Granite Speech 4.1 2B",
    "architecture": "granite_speech",
    "family": "granite",
    "parameters": "2.3B",
    "description": "6-language speech-to-text with translation.",
    "base_model": "ibm-granite/granite-speech-4.1-2b",
    "license": "apache-2.0",
    "language_count": 6,
    "languages": [
      "en",
      "fr",
      "de",
      "es",
      "pt",
      "ja"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 30,
    "accuracy_score": 92,
    "files": [
      {
        "filename": "granite-speech-4.1-2b-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 1528.6
      },
      {
        "filename": "granite-speech-4.1-2b-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 1744.9
      },
      {
        "filename": "granite-speech-4.1-2b-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 1931.2
      },
      {
        "filename": "granite-speech-4.1-2b-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 2441.3
      },
      {
        "filename": "granite-speech-4.1-2b-BF16.gguf",
        "quant": "BF16",
        "size_mb": 4417.1
      },
      {
        "filename": "granite-speech-4.1-2b-F16.gguf",
        "quant": "F16",
        "size_mb": 4418.0
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/granite-speech-4.1-2b-gguf"
  },
  {
    "id": "handy-computer/granite-speech-4.1-2b-plus-gguf",
    "slug": "granite-speech-4.1-2b-plus",
    "name": "Granite Speech 4.1 2B Plus",
    "architecture": "granite_speech",
    "family": "granite",
    "parameters": "2.1B",
    "description": "5-language speech-to-text with word-level timestamps.",
    "base_model": "ibm-granite/granite-speech-4.1-2b-plus",
    "license": "apache-2.0",
    "language_count": 5,
    "languages": [
      "en",
      "fr",
      "de",
      "es",
      "pt"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "word"
    },
    "speed_score": 29,
    "accuracy_score": 90,
    "files": [
      {
        "filename": "granite-speech-4.1-2b-plus-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 1420.7
      },
      {
        "filename": "granite-speech-4.1-2b-plus-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 1612.9
      },
      {
        "filename": "granite-speech-4.1-2b-plus-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 1773.7
      },
      {
        "filename": "granite-speech-4.1-2b-plus-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 2237.3
      },
      {
        "filename": "granite-speech-4.1-2b-plus-BF16.gguf",
        "quant": "BF16",
        "size_mb": 4033.1
      },
      {
        "filename": "granite-speech-4.1-2b-plus-F16.gguf",
        "quant": "F16",
        "size_mb": 4034.0
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/granite-speech-4.1-2b-plus-gguf"
  },
  {
    "id": "handy-computer/medasr-gguf",
    "slug": "medasr",
    "name": "MedASR",
    "architecture": "medasr",
    "family": "medasr",
    "parameters": "105M",
    "description": "English speech-to-text with token-level timestamps.",
    "base_model": "google/medasr",
    "license": "other",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 100,
    "accuracy_score": 30,
    "files": [
      {
        "filename": "medasr-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 79.2
      },
      {
        "filename": "medasr-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 89.9
      },
      {
        "filename": "medasr-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 101.2
      },
      {
        "filename": "medasr-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 121.8
      },
      {
        "filename": "medasr-F16.gguf",
        "quant": "F16",
        "size_mb": 201.7
      },
      {
        "filename": "medasr-F32.gguf",
        "quant": "F32",
        "size_mb": 401.8
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/medasr-gguf"
  },
  {
    "id": "handy-computer/moonshine-streaming-tiny-gguf",
    "slug": "moonshine-streaming-tiny",
    "name": "Moonshine Streaming Tiny",
    "architecture": "moonshine_streaming",
    "family": "moonshine",
    "parameters": "44M",
    "description": "English speech-to-text with streaming.",
    "base_model": "UsefulSensors/moonshine-streaming-tiny",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": true,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 100,
    "accuracy_score": 74,
    "files": [
      {
        "filename": "moonshine-streaming-tiny-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 48.1
      },
      {
        "filename": "moonshine-streaming-tiny-F16.gguf",
        "quant": "F16",
        "size_mb": 85.6
      },
      {
        "filename": "moonshine-streaming-tiny-F32.gguf",
        "quant": "F32",
        "size_mb": 169.6
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-streaming-tiny-gguf"
  },
  {
    "id": "handy-computer/moonshine-tiny-gguf",
    "slug": "moonshine-tiny",
    "name": "Moonshine Tiny",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "27M",
    "description": "English speech-to-text.",
    "base_model": "UsefulSensors/moonshine-tiny",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 100,
    "accuracy_score": 74,
    "files": [
      {
        "filename": "moonshine-tiny-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 33.8
      },
      {
        "filename": "moonshine-tiny-F16.gguf",
        "quant": "F16",
        "size_mb": 56.5
      },
      {
        "filename": "moonshine-tiny-F32.gguf",
        "quant": "F32",
        "size_mb": 104.9
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-tiny-gguf"
  },
  {
    "id": "handy-computer/moonshine-tiny-ar-gguf",
    "slug": "moonshine-tiny-ar",
    "name": "Moonshine Tiny (Arabic)",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "27M",
    "description": "Arabic speech-to-text.",
    "base_model": "UsefulSensors/moonshine-tiny-ar",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "ar"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 100,
    "accuracy_score": 17,
    "files": [
      {
        "filename": "moonshine-tiny-ar-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 33.8
      },
      {
        "filename": "moonshine-tiny-ar-F16.gguf",
        "quant": "F16",
        "size_mb": 56.5
      },
      {
        "filename": "moonshine-tiny-ar-F32.gguf",
        "quant": "F32",
        "size_mb": 104.9
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-tiny-ar-gguf"
  },
  {
    "id": "handy-computer/moonshine-tiny-ja-gguf",
    "slug": "moonshine-tiny-ja",
    "name": "Moonshine Tiny (Japanese)",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "27M",
    "description": "Japanese speech-to-text.",
    "base_model": "UsefulSensors/moonshine-tiny-ja",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "ja"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 100,
    "accuracy_score": 41,
    "files": [
      {
        "filename": "moonshine-tiny-ja-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 33.8
      },
      {
        "filename": "moonshine-tiny-ja-F16.gguf",
        "quant": "F16",
        "size_mb": 56.5
      },
      {
        "filename": "moonshine-tiny-ja-F32.gguf",
        "quant": "F32",
        "size_mb": 104.9
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-tiny-ja-gguf"
  },
  {
    "id": "handy-computer/moonshine-tiny-ko-gguf",
    "slug": "moonshine-tiny-ko",
    "name": "Moonshine Tiny (Korean)",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "27M",
    "description": "Korean speech-to-text.",
    "base_model": "UsefulSensors/moonshine-tiny-ko",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "ko"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 100,
    "accuracy_score": 55,
    "files": [
      {
        "filename": "moonshine-tiny-ko-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 33.8
      },
      {
        "filename": "moonshine-tiny-ko-F16.gguf",
        "quant": "F16",
        "size_mb": 56.5
      },
      {
        "filename": "moonshine-tiny-ko-F32.gguf",
        "quant": "F32",
        "size_mb": 104.9
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-tiny-ko-gguf"
  },
  {
    "id": "handy-computer/moonshine-tiny-uk-gguf",
    "slug": "moonshine-tiny-uk",
    "name": "Moonshine Tiny (Ukrainian)",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "27M",
    "description": "Ukrainian speech-to-text.",
    "base_model": "UsefulSensors/moonshine-tiny-uk",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "uk"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 100,
    "accuracy_score": 28,
    "files": [
      {
        "filename": "moonshine-tiny-uk-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 33.8
      },
      {
        "filename": "moonshine-tiny-uk-F16.gguf",
        "quant": "F16",
        "size_mb": 56.5
      },
      {
        "filename": "moonshine-tiny-uk-F32.gguf",
        "quant": "F32",
        "size_mb": 104.9
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-tiny-uk-gguf"
  },
  {
    "id": "handy-computer/moonshine-tiny-vi-gguf",
    "slug": "moonshine-tiny-vi",
    "name": "Moonshine Tiny (Vietnamese)",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "27M",
    "description": "Vietnamese speech-to-text.",
    "base_model": "UsefulSensors/moonshine-tiny-vi",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "vi"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 100,
    "accuracy_score": 42,
    "files": [
      {
        "filename": "moonshine-tiny-vi-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 33.8
      },
      {
        "filename": "moonshine-tiny-vi-F16.gguf",
        "quant": "F16",
        "size_mb": 56.5
      },
      {
        "filename": "moonshine-tiny-vi-F32.gguf",
        "quant": "F32",
        "size_mb": 104.9
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-tiny-vi-gguf"
  },
  {
    "id": "handy-computer/moonshine-tiny-zh-gguf",
    "slug": "moonshine-tiny-zh",
    "name": "Moonshine Tiny (Chinese)",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "27M",
    "description": "Chinese speech-to-text.",
    "base_model": "UsefulSensors/moonshine-tiny-zh",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "zh"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 100,
    "accuracy_score": 40,
    "files": [
      {
        "filename": "moonshine-tiny-zh-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 33.8
      },
      {
        "filename": "moonshine-tiny-zh-F16.gguf",
        "quant": "F16",
        "size_mb": 56.5
      },
      {
        "filename": "moonshine-tiny-zh-F32.gguf",
        "quant": "F32",
        "size_mb": 104.9
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-tiny-zh-gguf"
  },
  {
    "id": "handy-computer/moonshine-base-gguf",
    "slug": "moonshine-base",
    "name": "Moonshine Base",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "62M",
    "description": "English speech-to-text.",
    "base_model": "UsefulSensors/moonshine-base",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 99,
    "accuracy_score": 80,
    "files": [
      {
        "filename": "moonshine-base-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 73.9
      },
      {
        "filename": "moonshine-base-F16.gguf",
        "quant": "F16",
        "size_mb": 125.7
      },
      {
        "filename": "moonshine-base-F32.gguf",
        "quant": "F32",
        "size_mb": 236.2
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-base-gguf"
  },
  {
    "id": "handy-computer/moonshine-base-ar-gguf",
    "slug": "moonshine-base-ar",
    "name": "Moonshine Base (Arabic)",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "62M",
    "description": "Arabic speech-to-text.",
    "base_model": "UsefulSensors/moonshine-base-ar",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "ar"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 99,
    "accuracy_score": 20,
    "files": [
      {
        "filename": "moonshine-base-ar-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 73.9
      },
      {
        "filename": "moonshine-base-ar-F16.gguf",
        "quant": "F16",
        "size_mb": 125.7
      },
      {
        "filename": "moonshine-base-ar-F32.gguf",
        "quant": "F32",
        "size_mb": 236.2
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-base-ar-gguf"
  },
  {
    "id": "handy-computer/moonshine-base-ja-gguf",
    "slug": "moonshine-base-ja",
    "name": "Moonshine Base (Japanese)",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "62M",
    "description": "Japanese speech-to-text.",
    "base_model": "UsefulSensors/moonshine-base-ja",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "ja"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 99,
    "accuracy_score": 50,
    "files": [
      {
        "filename": "moonshine-base-ja-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 73.9
      },
      {
        "filename": "moonshine-base-ja-F16.gguf",
        "quant": "F16",
        "size_mb": 125.7
      },
      {
        "filename": "moonshine-base-ja-F32.gguf",
        "quant": "F32",
        "size_mb": 236.2
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-base-ja-gguf"
  },
  {
    "id": "handy-computer/moonshine-base-ko-gguf",
    "slug": "moonshine-base-ko",
    "name": "Moonshine Base (Korean)",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "62M",
    "description": "Korean speech-to-text.",
    "base_model": "UsefulSensors/moonshine-base-ko",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "ko"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 99,
    "accuracy_score": 58,
    "files": [
      {
        "filename": "moonshine-base-ko-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 73.9
      },
      {
        "filename": "moonshine-base-ko-F16.gguf",
        "quant": "F16",
        "size_mb": 125.7
      },
      {
        "filename": "moonshine-base-ko-F32.gguf",
        "quant": "F32",
        "size_mb": 236.2
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-base-ko-gguf"
  },
  {
    "id": "handy-computer/moonshine-base-uk-gguf",
    "slug": "moonshine-base-uk",
    "name": "Moonshine Base (Ukrainian)",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "62M",
    "description": "Ukrainian speech-to-text.",
    "base_model": "UsefulSensors/moonshine-base-uk",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "uk"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 99,
    "accuracy_score": 38,
    "files": [
      {
        "filename": "moonshine-base-uk-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 73.9
      },
      {
        "filename": "moonshine-base-uk-F16.gguf",
        "quant": "F16",
        "size_mb": 125.7
      },
      {
        "filename": "moonshine-base-uk-F32.gguf",
        "quant": "F32",
        "size_mb": 236.2
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-base-uk-gguf"
  },
  {
    "id": "handy-computer/moonshine-base-vi-gguf",
    "slug": "moonshine-base-vi",
    "name": "Moonshine Base (Vietnamese)",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "62M",
    "description": "Vietnamese speech-to-text.",
    "base_model": "UsefulSensors/moonshine-base-vi",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "vi"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 99,
    "accuracy_score": 52,
    "files": [
      {
        "filename": "moonshine-base-vi-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 73.9
      },
      {
        "filename": "moonshine-base-vi-F16.gguf",
        "quant": "F16",
        "size_mb": 125.7
      },
      {
        "filename": "moonshine-base-vi-F32.gguf",
        "quant": "F32",
        "size_mb": 236.2
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-base-vi-gguf"
  },
  {
    "id": "handy-computer/moonshine-base-zh-gguf",
    "slug": "moonshine-base-zh",
    "name": "Moonshine Base (Chinese)",
    "architecture": "moonshine",
    "family": "moonshine",
    "parameters": "62M",
    "description": "Chinese speech-to-text.",
    "base_model": "UsefulSensors/moonshine-base-zh",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "zh"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 99,
    "accuracy_score": 32,
    "files": [
      {
        "filename": "moonshine-base-zh-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 73.9
      },
      {
        "filename": "moonshine-base-zh-F16.gguf",
        "quant": "F16",
        "size_mb": 125.7
      },
      {
        "filename": "moonshine-base-zh-F32.gguf",
        "quant": "F32",
        "size_mb": 236.2
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-base-zh-gguf"
  },
  {
    "id": "handy-computer/moonshine-streaming-small-gguf",
    "slug": "moonshine-streaming-small",
    "name": "Moonshine Streaming Small",
    "architecture": "moonshine_streaming",
    "family": "moonshine",
    "parameters": "140M",
    "description": "English speech-to-text with streaming.",
    "base_model": "UsefulSensors/moonshine-streaming-small",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": true,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 95,
    "accuracy_score": 84,
    "files": [
      {
        "filename": "moonshine-streaming-small-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 189.3
      },
      {
        "filename": "moonshine-streaming-small-F16.gguf",
        "quant": "F16",
        "size_mb": 269.0
      },
      {
        "filename": "moonshine-streaming-small-F32.gguf",
        "quant": "F32",
        "size_mb": 536.1
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-streaming-small-gguf"
  },
  {
    "id": "handy-computer/moonshine-streaming-medium-gguf",
    "slug": "moonshine-streaming-medium",
    "name": "Moonshine Streaming Medium",
    "architecture": "moonshine_streaming",
    "family": "moonshine",
    "parameters": "266M",
    "description": "English speech-to-text with streaming.",
    "base_model": "UsefulSensors/moonshine-streaming-medium",
    "license": "mit",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": true,
      "translate": false,
      "lang_detect": false,
      "timestamps": "none"
    },
    "speed_score": 83,
    "accuracy_score": 87,
    "files": [
      {
        "filename": "moonshine-streaming-medium-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 282.1
      },
      {
        "filename": "moonshine-streaming-medium-F16.gguf",
        "quant": "F16",
        "size_mb": 509.1
      },
      {
        "filename": "moonshine-streaming-medium-F32.gguf",
        "quant": "F32",
        "size_mb": 1015.9
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/moonshine-streaming-medium-gguf"
  },
  {
    "id": "handy-computer/nemotron-speech-streaming-en-0.6b-gguf",
    "slug": "nemotron-speech-streaming-en-0.6b",
    "name": "Nemotron Speech Streaming EN",
    "architecture": "parakeet",
    "family": "nemotron",
    "parameters": "0.6B",
    "description": "English speech-to-text with streaming, token-level timestamps.",
    "base_model": "nvidia/nemotron-speech-streaming-en-0.6b",
    "license": "other",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": true,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 80,
    "accuracy_score": 86,
    "files": [
      {
        "filename": "nemotron-speech-streaming-en-0.6b-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 453.4
      },
      {
        "filename": "nemotron-speech-streaming-en-0.6b-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 514.0
      },
      {
        "filename": "nemotron-speech-streaming-en-0.6b-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 572.6
      },
      {
        "filename": "nemotron-speech-streaming-en-0.6b-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 695.8
      },
      {
        "filename": "nemotron-speech-streaming-en-0.6b-F16.gguf",
        "quant": "F16",
        "size_mb": 1180.3
      },
      {
        "filename": "nemotron-speech-streaming-en-0.6b-F32.gguf",
        "quant": "F32",
        "size_mb": 2357.9
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/nemotron-speech-streaming-en-0.6b-gguf"
  },
  {
    "id": "handy-computer/parakeet-tdt_ctc-110m-gguf",
    "slug": "parakeet-tdt_ctc-110m",
    "name": "Parakeet TDT-CTC 110M",
    "architecture": "parakeet",
    "family": "parakeet",
    "parameters": "110M",
    "description": "English speech-to-text with token-level timestamps.",
    "base_model": "nvidia/parakeet-tdt_ctc-110m",
    "license": "cc-by-4.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 98,
    "accuracy_score": 85,
    "files": [
      {
        "filename": "parakeet-tdt_ctc-110m-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 85.8
      },
      {
        "filename": "parakeet-tdt_ctc-110m-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 96.6
      },
      {
        "filename": "parakeet-tdt_ctc-110m-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 107.1
      },
      {
        "filename": "parakeet-tdt_ctc-110m-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 129.1
      },
      {
        "filename": "parakeet-tdt_ctc-110m-F16.gguf",
        "quant": "F16",
        "size_mb": 218.7
      },
      {
        "filename": "parakeet-tdt_ctc-110m-F32.gguf",
        "quant": "F32",
        "size_mb": 435.4
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/parakeet-tdt_ctc-110m-gguf"
  },
  {
    "id": "handy-computer/multitalker-parakeet-streaming-0.6b-v1-gguf",
    "slug": "multitalker-parakeet-streaming-0.6b-v1",
    "name": "Multitalker Parakeet Streaming EN",
    "architecture": "parakeet",
    "family": "parakeet",
    "parameters": "0.6B",
    "description": "English speech-to-text with streaming, token-level timestamps.",
    "base_model": "nvidia/multitalker-parakeet-streaming-0.6b-v1",
    "license": "other",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": true,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 96,
    "accuracy_score": 86,
    "files": [
      {
        "filename": "multitalker-parakeet-streaming-0.6b-v1-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 455.7
      },
      {
        "filename": "multitalker-parakeet-streaming-0.6b-v1-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 516.8
      },
      {
        "filename": "multitalker-parakeet-streaming-0.6b-v1-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 575.9
      },
      {
        "filename": "multitalker-parakeet-streaming-0.6b-v1-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 700.1
      },
      {
        "filename": "multitalker-parakeet-streaming-0.6b-v1-F16.gguf",
        "quant": "F16",
        "size_mb": 1188.3
      },
      {
        "filename": "multitalker-parakeet-streaming-0.6b-v1-F32.gguf",
        "quant": "F32",
        "size_mb": 2373.9
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/multitalker-parakeet-streaming-0.6b-v1-gguf"
  },
  {
    "id": "handy-computer/parakeet-ctc-0.6b-gguf",
    "slug": "parakeet-ctc-0.6b",
    "name": "Parakeet CTC 0.6B",
    "architecture": "parakeet",
    "family": "parakeet",
    "parameters": "0.6B",
    "description": "English speech-to-text with token-level timestamps.",
    "base_model": "nvidia/parakeet-ctc-0.6b",
    "license": "cc-by-4.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 94,
    "accuracy_score": 88,
    "files": [
      {
        "filename": "parakeet-ctc-0.6b-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 447.6
      },
      {
        "filename": "parakeet-ctc-0.6b-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 507.9
      },
      {
        "filename": "parakeet-ctc-0.6b-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 566.1
      },
      {
        "filename": "parakeet-ctc-0.6b-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 688.8
      },
      {
        "filename": "parakeet-ctc-0.6b-F16.gguf",
        "quant": "F16",
        "size_mb": 1163.7
      },
      {
        "filename": "parakeet-ctc-0.6b-F32.gguf",
        "quant": "F32",
        "size_mb": 2322.7
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/parakeet-ctc-0.6b-gguf"
  },
  {
    "id": "handy-computer/parakeet-rnnt-0.6b-gguf",
    "slug": "parakeet-rnnt-0.6b",
    "name": "Parakeet RNN-T 0.6B",
    "architecture": "parakeet",
    "family": "parakeet",
    "parameters": "0.6B",
    "description": "English speech-to-text with token-level timestamps.",
    "base_model": "nvidia/parakeet-rnnt-0.6b",
    "license": "cc-by-4.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 84,
    "accuracy_score": 90,
    "files": [
      {
        "filename": "parakeet-rnnt-0.6b-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 454.3
      },
      {
        "filename": "parakeet-rnnt-0.6b-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 514.7
      },
      {
        "filename": "parakeet-rnnt-0.6b-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 573.1
      },
      {
        "filename": "parakeet-rnnt-0.6b-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 695.9
      },
      {
        "filename": "parakeet-rnnt-0.6b-F16.gguf",
        "quant": "F16",
        "size_mb": 1178.7
      },
      {
        "filename": "parakeet-rnnt-0.6b-F32.gguf",
        "quant": "F32",
        "size_mb": 2352.7
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/parakeet-rnnt-0.6b-gguf"
  },
  {
    "id": "handy-computer/parakeet-ctc-1.1b-gguf",
    "slug": "parakeet-ctc-1.1b",
    "name": "Parakeet CTC 1.1B",
    "architecture": "parakeet",
    "family": "parakeet",
    "parameters": "1.1B",
    "description": "English speech-to-text with token-level timestamps.",
    "base_model": "nvidia/parakeet-ctc-1.1b",
    "license": "cc-by-4.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 83,
    "accuracy_score": 88,
    "files": [
      {
        "filename": "parakeet-ctc-1.1b-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 780.3
      },
      {
        "filename": "parakeet-ctc-1.1b-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 885.6
      },
      {
        "filename": "parakeet-ctc-1.1b-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 987.3
      },
      {
        "filename": "parakeet-ctc-1.1b-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 1201.5
      },
      {
        "filename": "parakeet-ctc-1.1b-F16.gguf",
        "quant": "F16",
        "size_mb": 2030.7
      },
      {
        "filename": "parakeet-ctc-1.1b-F32.gguf",
        "quant": "F32",
        "size_mb": 4053.7
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/parakeet-ctc-1.1b-gguf"
  },
  {
    "id": "handy-computer/parakeet-tdt-1.1b-gguf",
    "slug": "parakeet-tdt-1.1b",
    "name": "Parakeet TDT 1.1B",
    "architecture": "parakeet",
    "family": "parakeet",
    "parameters": "1.1B",
    "description": "English speech-to-text with token-level timestamps.",
    "base_model": "nvidia/parakeet-tdt-1.1b",
    "license": "cc-by-4.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 76,
    "accuracy_score": 91,
    "files": [
      {
        "filename": "parakeet-tdt-1.1b-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 787.0
      },
      {
        "filename": "parakeet-tdt-1.1b-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 892.4
      },
      {
        "filename": "parakeet-tdt-1.1b-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 994.2
      },
      {
        "filename": "parakeet-tdt-1.1b-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 1208.6
      },
      {
        "filename": "parakeet-tdt-1.1b-F16.gguf",
        "quant": "F16",
        "size_mb": 2045.8
      },
      {
        "filename": "parakeet-tdt-1.1b-F32.gguf",
        "quant": "F32",
        "size_mb": 4083.8
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/parakeet-tdt-1.1b-gguf"
  },
  {
    "id": "handy-computer/parakeet-rnnt-1.1b-gguf",
    "slug": "parakeet-rnnt-1.1b",
    "name": "Parakeet RNN-T 1.1B",
    "architecture": "parakeet",
    "family": "parakeet",
    "parameters": "1.1B",
    "description": "English speech-to-text with token-level timestamps.",
    "base_model": "nvidia/parakeet-rnnt-1.1b",
    "license": "cc-by-4.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 75,
    "accuracy_score": 91,
    "files": [
      {
        "filename": "parakeet-rnnt-1.1b-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 787.0
      },
      {
        "filename": "parakeet-rnnt-1.1b-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 892.4
      },
      {
        "filename": "parakeet-rnnt-1.1b-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 994.2
      },
      {
        "filename": "parakeet-rnnt-1.1b-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 1208.6
      },
      {
        "filename": "parakeet-rnnt-1.1b-F16.gguf",
        "quant": "F16",
        "size_mb": 2045.8
      },
      {
        "filename": "parakeet-rnnt-1.1b-F32.gguf",
        "quant": "F32",
        "size_mb": 4083.8
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/parakeet-rnnt-1.1b-gguf"
  },
  {
    "id": "handy-computer/parakeet-tdt_ctc-1.1b-gguf",
    "slug": "parakeet-tdt_ctc-1.1b",
    "name": "Parakeet TDT-CTC 1.1B",
    "architecture": "parakeet",
    "family": "parakeet",
    "parameters": "1.1B",
    "description": "English speech-to-text with token-level timestamps.",
    "base_model": "nvidia/parakeet-tdt_ctc-1.1b",
    "license": "cc-by-4.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "token"
    },
    "speed_score": 75,
    "accuracy_score": 88,
    "files": [
      {
        "filename": "parakeet-tdt_ctc-1.1b-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 787.0
      },
      {
        "filename": "parakeet-tdt_ctc-1.1b-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 892.4
      },
      {
        "filename": "parakeet-tdt_ctc-1.1b-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 994.2
      },
      {
        "filename": "parakeet-tdt_ctc-1.1b-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 1208.6
      },
      {
        "filename": "parakeet-tdt_ctc-1.1b-F16.gguf",
        "quant": "F16",
        "size_mb": 2045.8
      },
      {
        "filename": "parakeet-tdt_ctc-1.1b-F32.gguf",
        "quant": "F32",
        "size_mb": 4083.8
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/parakeet-tdt_ctc-1.1b-gguf"
  },
  {
    "id": "handy-computer/Qwen3-ASR-1.7B-gguf",
    "slug": "Qwen3-ASR-1.7B",
    "name": "Qwen3-ASR 1.7B",
    "architecture": "qwen3_asr",
    "family": "qwen3",
    "parameters": "2.0B",
    "description": "30-language speech-to-text with auto language detection.",
    "base_model": "Qwen/Qwen3-ASR-1.7B",
    "license": "apache-2.0",
    "language_count": 30,
    "languages": [
      "zh",
      "en",
      "yue",
      "ar",
      "de",
      "fr",
      "es",
      "pt",
      "id",
      "it",
      "ko",
      "ru",
      "th",
      "vi",
      "ja",
      "tr",
      "hi",
      "ms",
      "nl",
      "sv",
      "da",
      "fi",
      "pl",
      "cs",
      "fil",
      "fa",
      "el",
      "ro",
      "hu",
      "mk"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": true,
      "timestamps": "none"
    },
    "speed_score": 38,
    "accuracy_score": 90,
    "files": [
      {
        "filename": "Qwen3-ASR-1.7B-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 1258.7
      },
      {
        "filename": "Qwen3-ASR-1.7B-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 1447.0
      },
      {
        "filename": "Qwen3-ASR-1.7B-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 1614.1
      },
      {
        "filename": "Qwen3-ASR-1.7B-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 2083.8
      },
      {
        "filename": "Qwen3-ASR-1.7B-BF16.gguf",
        "quant": "BF16",
        "size_mb": 3893.9
      },
      {
        "filename": "Qwen3-ASR-1.7B-F16.gguf",
        "quant": "F16",
        "size_mb": 3901.9
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/Qwen3-ASR-1.7B-gguf"
  },
  {
    "id": "handy-computer/SenseVoiceSmall-gguf",
    "slug": "SenseVoiceSmall",
    "name": "SenseVoice Small",
    "architecture": "sensevoice",
    "family": "sensevoice",
    "parameters": "234M",
    "description": "5-language speech-to-text with auto language detection.",
    "base_model": "FunAudioLLM/SenseVoiceSmall",
    "license": "other",
    "language_count": 5,
    "languages": [
      "zh",
      "yue",
      "en",
      "ja",
      "ko"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": true,
      "timestamps": "none"
    },
    "speed_score": 98,
    "accuracy_score": 81,
    "files": [
      {
        "filename": "SenseVoiceSmall-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 139.0
      },
      {
        "filename": "SenseVoiceSmall-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 164.5
      },
      {
        "filename": "SenseVoiceSmall-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 187.3
      },
      {
        "filename": "SenseVoiceSmall-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 241.0
      },
      {
        "filename": "SenseVoiceSmall-F16.gguf",
        "quant": "F16",
        "size_mb": 448.6
      },
      {
        "filename": "SenseVoiceSmall-F32.gguf",
        "quant": "F32",
        "size_mb": 893.2
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/SenseVoiceSmall-gguf"
  },
  {
    "id": "handy-computer/Voxtral-Mini-3B-2507-gguf",
    "slug": "Voxtral-Mini-3B-2507",
    "name": "Voxtral Mini 3B",
    "architecture": "voxtral",
    "family": "voxtral",
    "parameters": "4.7B",
    "description": "8-language speech-to-text with translation, auto language detection.",
    "base_model": "mistralai/Voxtral-Mini-3B-2507",
    "license": "apache-2.0",
    "language_count": 8,
    "languages": [
      "en",
      "fr",
      "de",
      "es",
      "it",
      "pt",
      "nl",
      "hi"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": true,
      "timestamps": "none"
    },
    "speed_score": 14,
    "accuracy_score": 88,
    "files": [
      {
        "filename": "Voxtral-Mini-3B-2507-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 2846.5
      },
      {
        "filename": "Voxtral-Mini-3B-2507-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 3303.7
      },
      {
        "filename": "Voxtral-Mini-3B-2507-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 3690.2
      },
      {
        "filename": "Voxtral-Mini-3B-2507-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 4768.5
      },
      {
        "filename": "Voxtral-Mini-3B-2507-BF16.gguf",
        "quant": "BF16",
        "size_mb": 8931.9
      },
      {
        "filename": "Voxtral-Mini-3B-2507-F16.gguf",
        "quant": "F16",
        "size_mb": 8942.2
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/Voxtral-Mini-3B-2507-gguf"
  },
  {
    "id": "handy-computer/Voxtral-Small-24B-2507-gguf",
    "slug": "Voxtral-Small-24B-2507",
    "name": "Voxtral Small 24B",
    "architecture": "voxtral",
    "family": "voxtral",
    "parameters": "24.3B",
    "description": "8-language speech-to-text with translation, auto language detection.",
    "base_model": "mistralai/Voxtral-Small-24B-2507",
    "license": "apache-2.0",
    "language_count": 8,
    "languages": [
      "en",
      "fr",
      "de",
      "es",
      "it",
      "pt",
      "nl",
      "hi"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": true,
      "timestamps": "none"
    },
    "speed_score": 10,
    "accuracy_score": 90,
    "files": [
      {
        "filename": "Voxtral-Small-24B-2507-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 13639.7
      },
      {
        "filename": "Voxtral-Small-24B-2507-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 16344.7
      },
      {
        "filename": "Voxtral-Small-24B-2507-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 19012.9
      },
      {
        "filename": "Voxtral-Small-24B-2507-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 24614.7
      },
      {
        "filename": "Voxtral-Small-24B-2507-BF16.gguf",
        "quant": "BF16",
        "size_mb": 46288.8
      },
      {
        "filename": "Voxtral-Small-24B-2507-F16.gguf",
        "quant": "F16",
        "size_mb": 46299.1
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/Voxtral-Small-24B-2507-gguf"
  },
  {
    "id": "handy-computer/whisper-tiny-gguf",
    "slug": "whisper-tiny",
    "name": "Whisper Tiny",
    "architecture": "whisper",
    "family": "whisper",
    "parameters": "38M",
    "description": "99-language speech-to-text with translation, auto language detection, segment-level timestamps.",
    "base_model": "openai/whisper-tiny",
    "license": "apache-2.0",
    "language_count": 99,
    "languages": [
      "en",
      "zh",
      "de",
      "es",
      "ru",
      "ko",
      "fr",
      "ja",
      "pt",
      "tr",
      "pl",
      "ca",
      "nl",
      "ar",
      "sv",
      "it",
      "id",
      "hi",
      "fi",
      "vi",
      "he",
      "uk",
      "el",
      "ms",
      "cs",
      "ro",
      "da",
      "hu",
      "ta",
      "no",
      "th",
      "ur",
      "hr",
      "bg",
      "lt",
      "la",
      "mi",
      "ml",
      "cy",
      "sk",
      "te",
      "fa",
      "lv",
      "bn",
      "sr",
      "az",
      "sl",
      "kn",
      "et",
      "mk",
      "br",
      "eu",
      "is",
      "hy",
      "ne",
      "mn",
      "bs",
      "kk",
      "sq",
      "sw",
      "gl",
      "mr",
      "pa",
      "si",
      "km",
      "sn",
      "yo",
      "so",
      "af",
      "oc",
      "ka",
      "be",
      "tg",
      "sd",
      "gu",
      "am",
      "yi",
      "lo",
      "uz",
      "fo",
      "ht",
      "ps",
      "tk",
      "nn",
      "mt",
      "sa",
      "lb",
      "my",
      "bo",
      "tl",
      "mg",
      "as",
      "tt",
      "haw",
      "ln",
      "ha",
      "ba",
      "jw",
      "su"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": true,
      "timestamps": "segment"
    },
    "speed_score": 100,
    "accuracy_score": 61,
    "files": [
      {
        "filename": "whisper-tiny-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 41.6
      },
      {
        "filename": "whisper-tiny-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 42.2
      },
      {
        "filename": "whisper-tiny-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 42.8
      },
      {
        "filename": "whisper-tiny-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 43.9
      },
      {
        "filename": "whisper-tiny-F16.gguf",
        "quant": "F16",
        "size_mb": 76.4
      },
      {
        "filename": "whisper-tiny-F32.gguf",
        "quant": "F32",
        "size_mb": 145.9
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/whisper-tiny-gguf"
  },
  {
    "id": "handy-computer/whisper-tiny.en-gguf",
    "slug": "whisper-tiny.en",
    "name": "Whisper Tiny (English)",
    "architecture": "whisper",
    "family": "whisper",
    "parameters": "38M",
    "description": "English speech-to-text with segment-level timestamps.",
    "base_model": "openai/whisper-tiny.en",
    "license": "apache-2.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "segment"
    },
    "speed_score": 100,
    "accuracy_score": 68,
    "files": [
      {
        "filename": "whisper-tiny.en-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 41.5
      },
      {
        "filename": "whisper-tiny.en-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 42.1
      },
      {
        "filename": "whisper-tiny.en-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 42.7
      },
      {
        "filename": "whisper-tiny.en-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 43.8
      },
      {
        "filename": "whisper-tiny.en-F16.gguf",
        "quant": "F16",
        "size_mb": 76.3
      },
      {
        "filename": "whisper-tiny.en-F32.gguf",
        "quant": "F32",
        "size_mb": 145.8
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/whisper-tiny.en-gguf"
  },
  {
    "id": "handy-computer/whisper-base-gguf",
    "slug": "whisper-base",
    "name": "Whisper Base",
    "architecture": "whisper",
    "family": "whisper",
    "parameters": "73M",
    "description": "99-language speech-to-text with translation, auto language detection, segment-level timestamps.",
    "base_model": "openai/whisper-base",
    "license": "apache-2.0",
    "language_count": 99,
    "languages": [
      "en",
      "zh",
      "de",
      "es",
      "ru",
      "ko",
      "fr",
      "ja",
      "pt",
      "tr",
      "pl",
      "ca",
      "nl",
      "ar",
      "sv",
      "it",
      "id",
      "hi",
      "fi",
      "vi",
      "he",
      "uk",
      "el",
      "ms",
      "cs",
      "ro",
      "da",
      "hu",
      "ta",
      "no",
      "th",
      "ur",
      "hr",
      "bg",
      "lt",
      "la",
      "mi",
      "ml",
      "cy",
      "sk",
      "te",
      "fa",
      "lv",
      "bn",
      "sr",
      "az",
      "sl",
      "kn",
      "et",
      "mk",
      "br",
      "eu",
      "is",
      "hy",
      "ne",
      "mn",
      "bs",
      "kk",
      "sq",
      "sw",
      "gl",
      "mr",
      "pa",
      "si",
      "km",
      "sn",
      "yo",
      "so",
      "af",
      "oc",
      "ka",
      "be",
      "tg",
      "sd",
      "gu",
      "am",
      "yi",
      "lo",
      "uz",
      "fo",
      "ht",
      "ps",
      "tk",
      "nn",
      "mt",
      "sa",
      "lb",
      "my",
      "bo",
      "tl",
      "mg",
      "as",
      "tt",
      "haw",
      "ln",
      "ha",
      "ba",
      "jw",
      "su"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": true,
      "timestamps": "segment"
    },
    "speed_score": 99,
    "accuracy_score": 71,
    "files": [
      {
        "filename": "whisper-base-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 56.1
      },
      {
        "filename": "whisper-base-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 60.8
      },
      {
        "filename": "whisper-base-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 64.7
      },
      {
        "filename": "whisper-base-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 81.0
      },
      {
        "filename": "whisper-base-F16.gguf",
        "quant": "F16",
        "size_mb": 144.1
      },
      {
        "filename": "whisper-base-F32.gguf",
        "quant": "F32",
        "size_mb": 278.8
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/whisper-base-gguf"
  },
  {
    "id": "handy-computer/whisper-base.en-gguf",
    "slug": "whisper-base.en",
    "name": "Whisper Base (English)",
    "architecture": "whisper",
    "family": "whisper",
    "parameters": "73M",
    "description": "English speech-to-text with segment-level timestamps.",
    "base_model": "openai/whisper-base.en",
    "license": "apache-2.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "segment"
    },
    "speed_score": 99,
    "accuracy_score": 76,
    "files": [
      {
        "filename": "whisper-base.en-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 56.1
      },
      {
        "filename": "whisper-base.en-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 60.8
      },
      {
        "filename": "whisper-base.en-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 64.6
      },
      {
        "filename": "whisper-base.en-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 81.0
      },
      {
        "filename": "whisper-base.en-F16.gguf",
        "quant": "F16",
        "size_mb": 144.1
      },
      {
        "filename": "whisper-base.en-F32.gguf",
        "quant": "F32",
        "size_mb": 278.7
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/whisper-base.en-gguf"
  },
  {
    "id": "handy-computer/whisper-small.en-gguf",
    "slug": "whisper-small.en",
    "name": "Whisper Small (English)",
    "architecture": "whisper",
    "family": "whisper",
    "parameters": "242M",
    "description": "English speech-to-text with segment-level timestamps.",
    "base_model": "openai/whisper-small.en",
    "license": "apache-2.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "segment"
    },
    "speed_score": 80,
    "accuracy_score": 81,
    "files": [
      {
        "filename": "whisper-small.en-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 163.6
      },
      {
        "filename": "whisper-small.en-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 184.7
      },
      {
        "filename": "whisper-small.en-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 202.2
      },
      {
        "filename": "whisper-small.en-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 257.2
      },
      {
        "filename": "whisper-small.en-F16.gguf",
        "quant": "F16",
        "size_mb": 470.0
      },
      {
        "filename": "whisper-small.en-F32.gguf",
        "quant": "F32",
        "size_mb": 924.0
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/whisper-small.en-gguf"
  },
  {
    "id": "handy-computer/whisper-small-gguf",
    "slug": "whisper-small",
    "name": "Whisper Small",
    "architecture": "whisper",
    "family": "whisper",
    "parameters": "242M",
    "description": "99-language speech-to-text with translation, auto language detection, segment-level timestamps.",
    "base_model": "openai/whisper-small",
    "license": "apache-2.0",
    "language_count": 99,
    "languages": [
      "en",
      "zh",
      "de",
      "es",
      "ru",
      "ko",
      "fr",
      "ja",
      "pt",
      "tr",
      "pl",
      "ca",
      "nl",
      "ar",
      "sv",
      "it",
      "id",
      "hi",
      "fi",
      "vi",
      "he",
      "uk",
      "el",
      "ms",
      "cs",
      "ro",
      "da",
      "hu",
      "ta",
      "no",
      "th",
      "ur",
      "hr",
      "bg",
      "lt",
      "la",
      "mi",
      "ml",
      "cy",
      "sk",
      "te",
      "fa",
      "lv",
      "bn",
      "sr",
      "az",
      "sl",
      "kn",
      "et",
      "mk",
      "br",
      "eu",
      "is",
      "hy",
      "ne",
      "mn",
      "bs",
      "kk",
      "sq",
      "sw",
      "gl",
      "mr",
      "pa",
      "si",
      "km",
      "sn",
      "yo",
      "so",
      "af",
      "oc",
      "ka",
      "be",
      "tg",
      "sd",
      "gu",
      "am",
      "yi",
      "lo",
      "uz",
      "fo",
      "ht",
      "ps",
      "tk",
      "nn",
      "mt",
      "sa",
      "lb",
      "my",
      "bo",
      "tl",
      "mg",
      "as",
      "tt",
      "haw",
      "ln",
      "ha",
      "ba",
      "jw",
      "su"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": true,
      "timestamps": "segment"
    },
    "speed_score": 78,
    "accuracy_score": 80,
    "files": [
      {
        "filename": "whisper-small-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 163.7
      },
      {
        "filename": "whisper-small-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 184.8
      },
      {
        "filename": "whisper-small-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 202.3
      },
      {
        "filename": "whisper-small-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 257.3
      },
      {
        "filename": "whisper-small-F16.gguf",
        "quant": "F16",
        "size_mb": 470.1
      },
      {
        "filename": "whisper-small-F32.gguf",
        "quant": "F32",
        "size_mb": 924.0
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/whisper-small-gguf"
  },
  {
    "id": "handy-computer/whisper-medium.en-gguf",
    "slug": "whisper-medium.en",
    "name": "Whisper Medium (English)",
    "architecture": "whisper",
    "family": "whisper",
    "parameters": "764M",
    "description": "English speech-to-text with segment-level timestamps.",
    "base_model": "openai/whisper-medium.en",
    "license": "apache-2.0",
    "language_count": 1,
    "languages": [
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": false,
      "timestamps": "segment"
    },
    "speed_score": 44,
    "accuracy_score": 83,
    "files": [
      {
        "filename": "whisper-medium.en-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 480.7
      },
      {
        "filename": "whisper-medium.en-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 555.7
      },
      {
        "filename": "whisper-medium.en-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 617.9
      },
      {
        "filename": "whisper-medium.en-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 792.9
      },
      {
        "filename": "whisper-medium.en-F16.gguf",
        "quant": "F16",
        "size_mb": 1470.4
      },
      {
        "filename": "whisper-medium.en-F32.gguf",
        "quant": "F32",
        "size_mb": 2915.7
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/whisper-medium.en-gguf"
  },
  {
    "id": "handy-computer/whisper-large-v3-turbo-gguf",
    "slug": "whisper-large-v3-turbo",
    "name": "Whisper Large v3 Turbo",
    "architecture": "whisper",
    "family": "whisper",
    "parameters": "809M",
    "description": "100-language speech-to-text with auto language detection, segment-level timestamps.",
    "base_model": "openai/whisper-large-v3-turbo",
    "license": "apache-2.0",
    "language_count": 100,
    "languages": [
      "en",
      "zh",
      "de",
      "es",
      "ru",
      "ko",
      "fr",
      "ja",
      "pt",
      "tr",
      "pl",
      "ca",
      "nl",
      "ar",
      "sv",
      "it",
      "id",
      "hi",
      "fi",
      "vi",
      "he",
      "uk",
      "el",
      "ms",
      "cs",
      "ro",
      "da",
      "hu",
      "ta",
      "no",
      "th",
      "ur",
      "hr",
      "bg",
      "lt",
      "la",
      "mi",
      "ml",
      "cy",
      "sk",
      "te",
      "fa",
      "lv",
      "bn",
      "sr",
      "az",
      "sl",
      "kn",
      "et",
      "mk",
      "br",
      "eu",
      "is",
      "hy",
      "ne",
      "mn",
      "bs",
      "kk",
      "sq",
      "sw",
      "gl",
      "mr",
      "pa",
      "si",
      "km",
      "sn",
      "yo",
      "so",
      "af",
      "oc",
      "ka",
      "be",
      "tg",
      "sd",
      "gu",
      "am",
      "yi",
      "lo",
      "uz",
      "fo",
      "ht",
      "ps",
      "tk",
      "nn",
      "mt",
      "sa",
      "lb",
      "my",
      "bo",
      "tl",
      "mg",
      "as",
      "tt",
      "haw",
      "ln",
      "ha",
      "ba",
      "jw",
      "su",
      "yue"
    ],
    "capabilities": {
      "streaming": false,
      "translate": false,
      "lang_detect": true,
      "timestamps": "segment"
    },
    "speed_score": 35,
    "accuracy_score": 88,
    "files": [
      {
        "filename": "whisper-large-v3-turbo-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 511.2
      },
      {
        "filename": "whisper-large-v3-turbo-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 590.9
      },
      {
        "filename": "whisper-large-v3-turbo-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 660.5
      },
      {
        "filename": "whisper-large-v3-turbo-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 845.3
      },
      {
        "filename": "whisper-large-v3-turbo-F16.gguf",
        "quant": "F16",
        "size_mb": 1550.6
      }
    ],
    "default_quant": "Q8_0",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/whisper-large-v3-turbo-gguf"
  },
  {
    "id": "handy-computer/Breeze-ASR-25-gguf",
    "slug": "Breeze-ASR-25",
    "name": "Breeze-ASR-25",
    "architecture": "whisper",
    "family": "whisper",
    "parameters": "1.5B",
    "description": "Optimized for Taiwanese Mandarin. Code-switching support.",
    "base_model": "MediaTek-Research/Breeze-ASR-25",
    "license": "apache-2.0",
    "language_count": 2,
    "languages": [
      "zh",
      "en"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": true,
      "timestamps": "segment"
    },
    "speed_score": 23,
    "accuracy_score": 86,
    "files": [
      {
        "filename": "Breeze-ASR-25-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 950.4
      },
      {
        "filename": "Breeze-ASR-25-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 1106.6
      },
      {
        "filename": "Breeze-ASR-25-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 1236.3
      },
      {
        "filename": "Breeze-ASR-25-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 1590.7
      },
      {
        "filename": "Breeze-ASR-25-BF16.gguf",
        "quant": "BF16",
        "size_mb": 2952.6
      },
      {
        "filename": "Breeze-ASR-25-F16.gguf",
        "quant": "F16",
        "size_mb": 2962.5
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/Breeze-ASR-25-gguf"
  },
  {
    "id": "handy-computer/whisper-large-gguf",
    "slug": "whisper-large",
    "name": "Whisper Large",
    "architecture": "whisper",
    "family": "whisper",
    "parameters": "1.5B",
    "description": "99-language speech-to-text with translation, auto language detection, segment-level timestamps.",
    "base_model": "openai/whisper-large",
    "license": "apache-2.0",
    "language_count": 99,
    "languages": [
      "en",
      "zh",
      "de",
      "es",
      "ru",
      "ko",
      "fr",
      "ja",
      "pt",
      "tr",
      "pl",
      "ca",
      "nl",
      "ar",
      "sv",
      "it",
      "id",
      "hi",
      "fi",
      "vi",
      "he",
      "uk",
      "el",
      "ms",
      "cs",
      "ro",
      "da",
      "hu",
      "ta",
      "no",
      "th",
      "ur",
      "hr",
      "bg",
      "lt",
      "la",
      "mi",
      "ml",
      "cy",
      "sk",
      "te",
      "fa",
      "lv",
      "bn",
      "sr",
      "az",
      "sl",
      "kn",
      "et",
      "mk",
      "br",
      "eu",
      "is",
      "hy",
      "ne",
      "mn",
      "bs",
      "kk",
      "sq",
      "sw",
      "gl",
      "mr",
      "pa",
      "si",
      "km",
      "sn",
      "yo",
      "so",
      "af",
      "oc",
      "ka",
      "be",
      "tg",
      "sd",
      "gu",
      "am",
      "yi",
      "lo",
      "uz",
      "fo",
      "ht",
      "ps",
      "tk",
      "nn",
      "mt",
      "sa",
      "lb",
      "my",
      "bo",
      "tl",
      "mg",
      "as",
      "tt",
      "haw",
      "ln",
      "ha",
      "ba",
      "jw",
      "su"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": true,
      "timestamps": "segment"
    },
    "speed_score": 23,
    "accuracy_score": 83,
    "files": [
      {
        "filename": "whisper-large-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 950.4
      },
      {
        "filename": "whisper-large-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 1106.6
      },
      {
        "filename": "whisper-large-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 1236.3
      },
      {
        "filename": "whisper-large-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 1590.7
      },
      {
        "filename": "whisper-large-F16.gguf",
        "quant": "F16",
        "size_mb": 2962.5
      },
      {
        "filename": "whisper-large-F32.gguf",
        "quant": "F32",
        "size_mb": 5889.2
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/whisper-large-gguf"
  },
  {
    "id": "handy-computer/whisper-large-v2-gguf",
    "slug": "whisper-large-v2",
    "name": "Whisper Large v2",
    "architecture": "whisper",
    "family": "whisper",
    "parameters": "1.5B",
    "description": "99-language speech-to-text with translation, auto language detection, segment-level timestamps.",
    "base_model": "openai/whisper-large-v2",
    "license": "apache-2.0",
    "language_count": 99,
    "languages": [
      "en",
      "zh",
      "de",
      "es",
      "ru",
      "ko",
      "fr",
      "ja",
      "pt",
      "tr",
      "pl",
      "ca",
      "nl",
      "ar",
      "sv",
      "it",
      "id",
      "hi",
      "fi",
      "vi",
      "he",
      "uk",
      "el",
      "ms",
      "cs",
      "ro",
      "da",
      "hu",
      "ta",
      "no",
      "th",
      "ur",
      "hr",
      "bg",
      "lt",
      "la",
      "mi",
      "ml",
      "cy",
      "sk",
      "te",
      "fa",
      "lv",
      "bn",
      "sr",
      "az",
      "sl",
      "kn",
      "et",
      "mk",
      "br",
      "eu",
      "is",
      "hy",
      "ne",
      "mn",
      "bs",
      "kk",
      "sq",
      "sw",
      "gl",
      "mr",
      "pa",
      "si",
      "km",
      "sn",
      "yo",
      "so",
      "af",
      "oc",
      "ka",
      "be",
      "tg",
      "sd",
      "gu",
      "am",
      "yi",
      "lo",
      "uz",
      "fo",
      "ht",
      "ps",
      "tk",
      "nn",
      "mt",
      "sa",
      "lb",
      "my",
      "bo",
      "tl",
      "mg",
      "as",
      "tt",
      "haw",
      "ln",
      "ha",
      "ba",
      "jw",
      "su"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": true,
      "timestamps": "segment"
    },
    "speed_score": 23,
    "accuracy_score": 84,
    "files": [
      {
        "filename": "whisper-large-v2-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 950.4
      },
      {
        "filename": "whisper-large-v2-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 1106.6
      },
      {
        "filename": "whisper-large-v2-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 1236.3
      },
      {
        "filename": "whisper-large-v2-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 1590.7
      },
      {
        "filename": "whisper-large-v2-F16.gguf",
        "quant": "F16",
        "size_mb": 2962.5
      },
      {
        "filename": "whisper-large-v2-F32.gguf",
        "quant": "F32",
        "size_mb": 5889.2
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/whisper-large-v2-gguf"
  },
  {
    "id": "handy-computer/whisper-large-v3-gguf",
    "slug": "whisper-large-v3",
    "name": "Whisper Large v3",
    "architecture": "whisper",
    "family": "whisper",
    "parameters": "1.5B",
    "description": "100-language speech-to-text with translation, auto language detection, segment-level timestamps.",
    "base_model": "openai/whisper-large-v3",
    "license": "apache-2.0",
    "language_count": 100,
    "languages": [
      "en",
      "zh",
      "de",
      "es",
      "ru",
      "ko",
      "fr",
      "ja",
      "pt",
      "tr",
      "pl",
      "ca",
      "nl",
      "ar",
      "sv",
      "it",
      "id",
      "hi",
      "fi",
      "vi",
      "he",
      "uk",
      "el",
      "ms",
      "cs",
      "ro",
      "da",
      "hu",
      "ta",
      "no",
      "th",
      "ur",
      "hr",
      "bg",
      "lt",
      "la",
      "mi",
      "ml",
      "cy",
      "sk",
      "te",
      "fa",
      "lv",
      "bn",
      "sr",
      "az",
      "sl",
      "kn",
      "et",
      "mk",
      "br",
      "eu",
      "is",
      "hy",
      "ne",
      "mn",
      "bs",
      "kk",
      "sq",
      "sw",
      "gl",
      "mr",
      "pa",
      "si",
      "km",
      "sn",
      "yo",
      "so",
      "af",
      "oc",
      "ka",
      "be",
      "tg",
      "sd",
      "gu",
      "am",
      "yi",
      "lo",
      "uz",
      "fo",
      "ht",
      "ps",
      "tk",
      "nn",
      "mt",
      "sa",
      "lb",
      "my",
      "bo",
      "tl",
      "mg",
      "as",
      "tt",
      "haw",
      "ln",
      "ha",
      "ba",
      "jw",
      "su",
      "yue"
    ],
    "capabilities": {
      "streaming": false,
      "translate": true,
      "lang_detect": true,
      "timestamps": "segment"
    },
    "speed_score": 23,
    "accuracy_score": 89,
    "files": [
      {
        "filename": "whisper-large-v3-Q4_K_M.gguf",
        "quant": "Q4_K_M",
        "size_mb": 951.1
      },
      {
        "filename": "whisper-large-v3-Q5_K_M.gguf",
        "quant": "Q5_K_M",
        "size_mb": 1107.4
      },
      {
        "filename": "whisper-large-v3-Q6_K.gguf",
        "quant": "Q6_K",
        "size_mb": 1237.0
      },
      {
        "filename": "whisper-large-v3-Q8_0.gguf",
        "quant": "Q8_0",
        "size_mb": 1591.4
      },
      {
        "filename": "whisper-large-v3-F16.gguf",
        "quant": "F16",
        "size_mb": 2963.3
      }
    ],
    "default_quant": "Q5_K_M",
    "recommended": false,
    "recommended_rank": null,
    "huggingface_url": "https://huggingface.co/handy-computer/whisper-large-v3-gguf"
  }
];