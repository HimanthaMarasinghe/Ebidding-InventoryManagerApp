import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

interface ImageGalleryProps {
  images: string[];
  selectedImage: number;
  onImageSelect: (index: number) => void;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({ images, selectedImage, onImageSelect }) => (
  <View style={styles.imageContainer}>
    <Image source={{ uri: images[selectedImage] }} style={styles.mainImage} />
    <View style={styles.imageCounter}>
      <Text style={styles.imageCounterText}>{selectedImage + 1} / {images.length}</Text>
    </View>
    
    {images.length > 1 && (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.thumbnailContainer}>
        {images.map((image, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => onImageSelect(index)}
            style={[styles.thumbnail, selectedImage === index && styles.selectedThumbnail]}
          >
            <Image source={{ uri: image }} style={styles.thumbnailImage} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    )}
  </View>
);

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusStyle = () => {
    switch (status) {
      case 'Active':
        return { backgroundColor: '#10B981', color: '#fff' };
      case 'Pending':
        return { backgroundColor: '#3B82F6', color: '#fff' };
      case 'Completed':
        return { backgroundColor: '#6B7280', color: '#fff' };
      case 'Not Scheduled':
        return { backgroundColor: '#F59E0B', color: '#fff' };
      default:
        return { backgroundColor: '#9CA3AF', color: '#fff' };
    }
  };

  const statusStyle = getStatusStyle();
  
  return (
    <View style={[styles.statusBadge, { backgroundColor: statusStyle.backgroundColor }]}>
      <Text style={[styles.statusText, { color: statusStyle.color }]}>{status}</Text>
    </View>
  );
};

interface InfoRowProps {
  icon: string;
  label: string;
  value: string;
}

export const InfoRow: React.FC<InfoRowProps> = ({ icon, label, value }) => (
  <View style={styles.infoRow}>
    <Ionicons name={icon as any} size={20} color="#666" />
    <View style={styles.infoText}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

interface InspectionListProps {
  inspections: {
    date: string;
    time: string;
    inspectorName: string;
    inspectorContact: string;
    purpose: string;
    status: 'Scheduled' | 'Completed' | 'Cancelled';
    notes?: string;
  }[];
}

export const InspectionList: React.FC<InspectionListProps> = ({ inspections }) => (
  <View style={styles.inspectionContainer}>
    <Text style={styles.sectionTitle}>Scheduled Inspections</Text>
    {inspections.length === 0 ? (
      <Text style={styles.noDataText}>No inspections scheduled</Text>
    ) : (
      inspections.map((inspection, index) => (
        <View key={index} style={styles.inspectionCard}>
          <View style={styles.inspectionHeader}>
            <View style={styles.inspectionInfo}>
              <Text style={styles.inspectionDate}>{inspection.date} at {inspection.time}</Text>
              <Text style={styles.inspectorName}>{inspection.inspectorName}</Text>
              <Text style={styles.inspectionPurpose}>{inspection.purpose}</Text>
            </View>
            <View style={[
              styles.inspectionStatus, 
              { backgroundColor: inspection.status === 'Completed' ? '#10B981' : 
                                 inspection.status === 'Cancelled' ? '#EF4444' : '#3B82F6' }
            ]}>
              <Text style={styles.inspectionStatusText}>{inspection.status}</Text>
            </View>
          </View>
          <Text style={styles.inspectorContact}>Contact: {inspection.inspectorContact}</Text>
          {inspection.notes && (
            <Text style={styles.inspectionNotes}>Notes: {inspection.notes}</Text>
          )}
        </View>
      ))
    )}
  </View>
);

interface YardOperationsProps {
  yardOps: {
    storageLocation: string;
    storageFee: number;
    handlingInstructions: string;
    securityLevel: 'Low' | 'Medium' | 'High';
    releaseInstructions?: string;
  };
  formatCurrency: (amount: number) => string;
}

export const YardOperations: React.FC<YardOperationsProps> = ({ yardOps, formatCurrency }) => (
  <View style={styles.yardContainer}>
    <Text style={styles.sectionTitle}>Yard Operations</Text>
    <View style={styles.yardInfoGrid}>
      <InfoRow icon="location" label="Storage Location" value={yardOps.storageLocation} />
      <InfoRow icon="cash" label="Storage Fee" value={formatCurrency(yardOps.storageFee)} />
      <InfoRow 
        icon="shield" 
        label="Security Level" 
        value={yardOps.securityLevel} 
      />
    </View>
    
    <View style={styles.instructionsContainer}>
      <Text style={styles.instructionsTitle}>Handling Instructions</Text>
      <Text style={styles.instructionsText}>{yardOps.handlingInstructions}</Text>
    </View>
    
    {yardOps.releaseInstructions && (
      <View style={styles.instructionsContainer}>
        <Text style={styles.instructionsTitle}>Release Instructions</Text>
        <Text style={styles.instructionsText}>{yardOps.releaseInstructions}</Text>
      </View>
    )}
  </View>
);

interface PaymentReleaseActionsProps {
  onMarkPaid: () => void;
  onMarkCollected: () => void;
  onGenerateReport: () => void;
  paymentStatus?: 'Pending' | 'Paid' | 'Overdue';
  collectionStatus?: 'Pending' | 'Collected' | 'Overdue';
}

export const PaymentReleaseActions: React.FC<PaymentReleaseActionsProps> = ({ 
  onMarkPaid, 
  onMarkCollected, 
  onGenerateReport,
  paymentStatus,
  collectionStatus 
}) => (
  <View style={styles.actionsContainer}>
    <Text style={styles.sectionTitle}>Release Management</Text>
    
    <View style={styles.actionButtons}>
      {paymentStatus === 'Pending' && (
        <TouchableOpacity style={styles.actionButton} onPress={onMarkPaid}>
          <Ionicons name="card" size={20} color="#fff" />
          <Text style={styles.actionButtonText}>Mark Payment Received</Text>
        </TouchableOpacity>
      )}
      
      {paymentStatus === 'Paid' && collectionStatus === 'Pending' && (
        <TouchableOpacity style={[styles.actionButton, styles.collectButton]} onPress={onMarkCollected}>
          <Ionicons name="checkmark-circle" size={20} color="#fff" />
          <Text style={styles.actionButtonText}>Mark as Collected</Text>
        </TouchableOpacity>
      )}
      
      <TouchableOpacity style={[styles.actionButton, styles.reportButton]} onPress={onGenerateReport}>
        <Ionicons name="document-text" size={20} color="#fff" />
        <Text style={styles.actionButtonText}>Generate Report</Text>
      </TouchableOpacity>
    </View>
  </View>
);

interface FinancialSummaryProps {
  summary: {
    finalSalePrice: number;
    buyerPremium: number;
    sellerCommission: number;
    storageFees: number;
    handlingFees: number;
    netProceeds: number;
    taxes: number;
  };
  formatCurrency: (amount: number) => string;
}

export const FinancialSummary: React.FC<FinancialSummaryProps> = ({ summary, formatCurrency }) => (
  <View style={styles.financialContainer}>
    <Text style={styles.sectionTitle}>Financial Summary</Text>
    <View style={styles.financialGrid}>
      <View style={styles.financialRow}>
        <Text style={styles.financialLabel}>Final Sale Price:</Text>
        <Text style={styles.financialValue}>{formatCurrency(summary.finalSalePrice)}</Text>
      </View>
      <View style={styles.financialRow}>
        <Text style={styles.financialLabel}>Buyer Premium:</Text>
        <Text style={styles.financialValue}>{formatCurrency(summary.buyerPremium)}</Text>
      </View>
      <View style={styles.financialRow}>
        <Text style={styles.financialLabel}>Seller Commission:</Text>
        <Text style={styles.financialValue}>-{formatCurrency(summary.sellerCommission)}</Text>
      </View>
      <View style={styles.financialRow}>
        <Text style={styles.financialLabel}>Storage Fees:</Text>
        <Text style={styles.financialValue}>-{formatCurrency(summary.storageFees)}</Text>
      </View>
      <View style={styles.financialRow}>
        <Text style={styles.financialLabel}>Handling Fees:</Text>
        <Text style={styles.financialValue}>-{formatCurrency(summary.handlingFees)}</Text>
      </View>
      <View style={styles.financialRow}>
        <Text style={styles.financialLabel}>Taxes:</Text>
        <Text style={styles.financialValue}>-{formatCurrency(summary.taxes)}</Text>
      </View>
      <View style={[styles.financialRow, styles.financialTotal]}>
        <Text style={styles.financialTotalLabel}>Net Proceeds:</Text>
        <Text style={styles.financialTotalValue}>{formatCurrency(summary.netProceeds)}</Text>
      </View>
    </View>
  </View>
);

interface DocumentListProps {
  documents: {
    name: string;
    type: string;
    url: string;
  }[];
}

export const DocumentList: React.FC<DocumentListProps> = ({ documents }) => (
  <View style={styles.documentsContainer}>
    <Text style={styles.sectionTitle}>Documents</Text>
    {documents.map((doc, index) => (
      <TouchableOpacity key={index} style={styles.documentItem}>
        <Ionicons name="document" size={20} color="#1e3a5f" />
        <View style={styles.documentInfo}>
          <Text style={styles.documentName}>{doc.name}</Text>
          <Text style={styles.documentType}>{doc.type}</Text>
        </View>
        <Ionicons name="download" size={16} color="#666" />
      </TouchableOpacity>
    ))}
  </View>
);

const styles = StyleSheet.create({
  imageContainer: {
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  mainImage: {
    width: width,
    height: 250,
    resizeMode: 'cover',
  },
  imageCounter: {
    position: 'absolute',
    bottom: 60,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  imageCounterText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  thumbnailContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  thumbnail: {
    width: 50,
    height: 50,
    marginRight: 8,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e5e5e5',
  },
  selectedThumbnail: {
    borderColor: '#1e3a5f',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  infoText: {
    marginLeft: 12,
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    color: '#1f2937',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  inspectionContainer: {
    marginBottom: 20,
  },
  noDataText: {
    fontSize: 14,
    color: '#6b7280',
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: 20,
  },
  inspectionCard: {
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  inspectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  inspectionInfo: {
    flex: 1,
  },
  inspectionDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  inspectorName: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 2,
  },
  inspectionPurpose: {
    fontSize: 14,
    color: '#6b7280',
  },
  inspectionStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  inspectionStatusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  inspectorContact: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 4,
  },
  inspectionNotes: {
    fontSize: 14,
    color: '#374151',
    fontStyle: 'italic',
  },
  yardContainer: {
    marginBottom: 20,
  },
  yardInfoGrid: {
    marginBottom: 16,
  },
  instructionsContainer: {
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  instructionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  instructionsText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
  },
  actionsContainer: {
    marginBottom: 20,
  },
  actionButtons: {
    gap: 12,
  },
  actionButton: {
    backgroundColor: '#1e3a5f',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  collectButton: {
    backgroundColor: '#10B981',
  },
  reportButton: {
    backgroundColor: '#6366f1',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  financialContainer: {
    marginBottom: 20,
  },
  financialGrid: {
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 8,
  },
  financialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  financialLabel: {
    fontSize: 14,
    color: '#4b5563',
  },
  financialValue: {
    fontSize: 14,
    color: '#1f2937',
    fontWeight: '500',
  },
  financialTotal: {
    borderTopWidth: 1,
    borderTopColor: '#d1d5db',
    paddingTop: 12,
    marginTop: 8,
  },
  financialTotalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  financialTotalValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#059669',
  },
  documentsContainer: {
    marginBottom: 20,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    marginBottom: 8,
  },
  documentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  documentName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1f2937',
  },
  documentType: {
    fontSize: 12,
    color: '#6b7280',
  },
});
