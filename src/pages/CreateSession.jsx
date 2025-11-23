import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/ui/Layout';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { createSession } from '../firebase/database';
import { createSessionObject } from '../utils/sessionHelpers';
import { validateNickname, validatePeopleCount } from '../utils/validators';

const CreateSession = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    hostName: '',
    hostRole: 'commensale',
    hostPeopleCount: 1,
    roundToEuro: true,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user types
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate
    const newErrors = {};

    const nicknameValidation = validateNickname(formData.hostName);
    if (!nicknameValidation.valid) {
      newErrors.hostName = nicknameValidation.error;
    }

    if (formData.hostRole === 'commensale') {
      const peopleValidation = validatePeopleCount(formData.hostPeopleCount);
      if (!peopleValidation.valid) {
        newErrors.hostPeopleCount = peopleValidation.error;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const sessionData = createSessionObject(
        formData.hostName.trim(),
        formData.hostRole,
        formData.hostPeopleCount,
        formData.roundToEuro
      );

      await createSession(sessionData);

      // Navigate to host dashboard
      navigate(`/host/${sessionData.id}`);
    } catch (error) {
      console.error('Error creating session:', error);
      setErrors({ submit: 'Errore nella creazione della sessione. Riprova.' });
      setLoading(false);
    }
  };

  return (
    <Layout maxWidth="md">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-display text-primary-500 mb-2">
            🍽️ DividiLaCena
          </h1>
          <p className="text-body text-neutral-600">
            Dividi il conto in modo semplice e veloce
          </p>
        </div>

        {/* Form Card */}
        <Card>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <h2 className="text-title text-neutral-800">Crea una Nuova Cena</h2>

            {/* Host Name */}
            <Input
              label="Il Tuo Nome"
              type="text"
              value={formData.hostName}
              onChange={(e) => handleChange('hostName', e.target.value)}
              placeholder="Mario Rossi"
              required
              error={errors.hostName}
            />

            {/* Host Role */}
            <div className="flex flex-col gap-2">
              <label className="font-medium text-neutral-700 text-sm">
                Chi sei? <span className="text-error">*</span>
              </label>

              <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-neutral-50 transition-colors">
                <input
                  type="radio"
                  name="hostRole"
                  value="commensale"
                  checked={formData.hostRole === 'commensale'}
                  onChange={(e) => handleChange('hostRole', e.target.value)}
                  className="w-5 h-5 text-primary-500"
                />
                <div className="flex-1">
                  <div className="font-medium text-neutral-800">Sono un Commensale</div>
                  <div className="text-sm text-neutral-600">
                    Parteciperò alla divisione del conto
                  </div>
                </div>
              </label>

              <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-neutral-50 transition-colors">
                <input
                  type="radio"
                  name="hostRole"
                  value="ristorante"
                  checked={formData.hostRole === 'ristorante'}
                  onChange={(e) => handleChange('hostRole', e.target.value)}
                  className="w-5 h-5 text-primary-500"
                />
                <div className="flex-1">
                  <div className="font-medium text-neutral-800">Sono il Ristorante</div>
                  <div className="text-sm text-neutral-600">
                    Non parteciperò alla divisione
                  </div>
                </div>
              </label>
            </div>

            {/* People Count (only if commensale) */}
            {formData.hostRole === 'commensale' && (
              <Input
                label="Per quante persone paghi?"
                type="number"
                value={formData.hostPeopleCount}
                onChange={(e) => handleChange('hostPeopleCount', parseInt(e.target.value) || 1)}
                min="1"
                max="20"
                required
                error={errors.hostPeopleCount}
              />
            )}

            {/* Round to Euro */}
            <label className="flex items-center gap-3 p-4 bg-neutral-100 rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={formData.roundToEuro}
                onChange={(e) => handleChange('roundToEuro', e.target.checked)}
                className="w-5 h-5 text-primary-500"
              />
              <div className="flex-1">
                <div className="font-medium text-neutral-800">
                  Arrotonda i totali all'euro
                </div>
                <div className="text-sm text-neutral-600">
                  12.30€ → 12.00€, 12.60€ → 13.00€
                </div>
              </div>
            </label>

            {/* Submit Error */}
            {errors.submit && (
              <div className="p-4 bg-red-50 border-2 border-error rounded-lg text-error text-sm">
                {errors.submit}
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={loading}
            >
              {loading ? 'Creazione in corso...' : 'Crea Sessione'}
            </Button>
          </form>
        </Card>

        {/* Info Footer */}
        <Card className="bg-primary-50 border-2 border-primary-200">
          <div className="flex items-start gap-3">
            <span className="text-2xl">ℹ️</span>
            <div className="text-sm text-neutral-700">
              <p className="font-medium mb-1">Come funziona:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Crea la sessione e ottieni un link da condividere</li>
                <li>Aggiungi le voci del conto</li>
                <li>Ogni partecipante seleziona cosa ha consumato</li>
                <li>L'app calcola automaticamente quanto deve pagare ciascuno</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default CreateSession;
