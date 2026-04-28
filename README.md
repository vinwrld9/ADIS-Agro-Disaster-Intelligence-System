# Agro-Disaster Intelligence System

A production-grade GIS dashboard for Lesotho's agriculture and disaster management, powered by ReLU neural networks for real-time crop recommendations and disaster risk predictions.

## Features

### 🧠 Neural Network Integration
- **ReLU Activation Function**: Sparse rectified activation for efficient gradient propagation
- **Multi-task Learning**: Simultaneous crop recommendation and disaster risk prediction
- **Real-time Inference**: <500ms prediction latency
- **Expert System Validation**: Hard constraint checks on AI predictions

### 🗺️ Interactive Dashboard
- Real-time KPI monitoring (risk scores, soil moisture, crop health, water stress)
- Interactive Leaflet map with district-level risk visualization
- Live disaster alerts with severity indicators
- Crop recommendation engine with suitability scores
- Soil composition metrics and rainfall patterns
- Satellite mosaic background with drift animation

### 🔬 Technical Stack
- **Frontend**: React 18, TypeScript, Vite
- **Styling**: SCSS Modules with Dark Product aesthetic
- **Mapping**: Leaflet with dark basemaps
- **Charts**: Recharts with custom theming
- **Animation**: Framer Motion for micro-interactions
- **Backend (Planned)**: Django + PostGIS + TensorFlow

## Architecture

### Neural Network Design
```
Input Layer [25 features]
    ↓ (He Normal Init)
Hidden Layer 1 [128 neurons, ReLU, Dropout 0.2]
    ↓
Hidden Layer 2 [64 neurons, ReLU, Dropout 0.2]
    ↓
Hidden Layer 3 [32 neurons, ReLU, Dropout 0.3]
    ↓
Output Layer:
  - Crop: [5 neurons, Softmax]
  - Disaster: [4 neurons, Sigmoid]
```

### ReLU Activation
```
ReLU(x) = max(0, x)
∂ReLU/∂x = 1 if x > 0, else 0
```

### Data Pipeline
1. **Real Data Sources** (when API connected):
   - Climate APIs (OpenWeatherMap, NASA POWER, CHIRPS)
   - Satellite imagery (Sentinel-2, Landsat 8, MODIS)
   - Soil databases (SoilGrids, FAO Digital Soil Map)
   - Geological surveys

2. **Preprocessing**:
   - Feature normalization (mean=0, std=1)
   - One-hot encoding for categorical variables
   - Spatial queries via PostGIS

3. **Inference**:
   - REST API endpoint `/api/predict/`
   - Feature extraction from GPS coordinates
   - Neural network forward pass
   - Expert system validation

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

The application will run on `http://localhost:4173` by default. Set `VITE_PORT` to use a different local port.

### Environment Variables
```env
VITE_API_URL=http://localhost:8000/api  # Django backend URL
VITE_PORT=4173                          # Local Vite dev/preview port
VITE_USE_REAL_DATA=false                # Toggle real/mock data
VITE_ENABLE_NEURAL_NETWORK=true         # Enable NN predictions
```

## API Integration

### Prediction Endpoint
```typescript
POST /api/predict/
{
  "latitude": -29.3167,
  "longitude": 27.4833
}

Response:
{
  "location": { "latitude": -29.3167, "longitude": 27.4833 },
  "district": "Maseru",
  "crop_recommendations": [
    { "crop": "Maize", "suitability": 0.92 },
    { "crop": "Sorghum", "suitability": 0.88 }
  ],
  "disaster_risks": [
    { "type": "Drought", "probability": 0.23 },
    { "type": "Flood", "probability": 0.12 }
  ],
  "inference_time_ms": 120
}
```

## Design System

### Color Palette
- **Background**: `#0F0F0F`
- **Surface**: `#1A1A1A`
- **Accent**: `#F4A261` (Sandstone Amber)
- **Success**: `#2A9D8F` (Teal)
- **Warning**: `#F4A261` (Amber)
- **Error**: `#E76F51` (Terracotta)

### Typography
- **Headings**: Clash Display
- **Body**: Inter

### Components
All components follow the Dark Product aesthetic with:
- Frosted glass effect (`backdrop-filter: blur(12px)`)
- 7:1 contrast ratio for AAA accessibility
- Visible focus rings on all interactive elements
- Smooth micro-interactions with Framer Motion

## Neural Network Training

### Required Calculations

**Forward Pass**:
```
z[l] = W[l] · a[l-1] + b[l]
a[l] = ReLU(z[l]) = max(0, z[l])
```

**Loss Functions**:
```
L_crop = -Σ y_i · log(y_hat_i)                    # Categorical cross-entropy
L_disaster = -Σ [y_k · log(y_hat_k) + ...]        # Binary cross-entropy
L_total = λ_crop · L_crop + λ_disaster · L_disaster + λ_reg · Σ||W||²
```

**Backpropagation**:
```
∂L/∂z[l] = ∂L/∂a[l] ⊙ 1[z[l] > 0]
∂L/∂W[l] = (1/m) · ∂L/∂z[l] · (a[l-1])^T
```

**Optimization (Adam)**:
```
m_t = β₁ · m_{t-1} + (1-β₁) · ∇W
v_t = β₂ · v_{t-1} + (1-β₂) · (∇W)²
W := W - α · m_hat / (√v_hat + ε)
```

### Training Script
See `docs/train_model.py` for complete TensorFlow implementation.

## Deployment

### Production Build
```bash
npm run build
```

### Backend Requirements
- Django 4.2+
- PostGIS 3.3+
- TensorFlow 2.14+ or PyTorch 2.0+
- Python 3.10+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Acknowledgments

- ReLU activation function: widely adopted deep learning baseline for feed-forward networks
- Lesotho geological and agricultural data: Ministry of Agriculture and Food Security
- Satellite imagery: ESA Sentinel, NASA Landsat, MODIS
- Dark basemap: Stadia Maps

## Contact

For questions about the neural network architecture or data integration, please open an issue on GitHub.
