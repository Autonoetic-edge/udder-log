import { Request, Response } from 'express';
import { CowModel } from '../models/Cow';
import mongoose, { Types, Document } from 'mongoose';

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}

// Update record interfaces to extend Document
interface BaseRecord extends Document {
  date: string;
  notes?: string;
}

interface InseminationRecord extends BaseRecord {
  technician: string;
  result: string;
}

interface MedicalTest extends BaseRecord {
  test_type: string;
  result: string;
}

interface Delivery extends BaseRecord {
  calf_id: string;
  gender: string;
}

interface TimelineEvent extends BaseRecord {
  type: string;
  description: string;
}

export const getDashboardStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const cows = await CowModel.find({});
    
    const totalCows = cows.length;
    const healthyCows = cows.filter((cow) => cow.health_status === 'Healthy').length;
    const sickCows = cows.filter((cow) => cow.health_status === 'Sick').length;
    
    const cowsWithMilkYield = cows.filter((cow) => cow.milk_yield && !isNaN(parseFloat(cow.milk_yield)));
    const totalMilkYield = cowsWithMilkYield.reduce((total, cow) => 
      total + parseFloat(cow.milk_yield || '0'), 0);
    const averageMilkYield = cowsWithMilkYield.length > 0 ? totalMilkYield / cowsWithMilkYield.length : 0;
    
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentInseminations = cows.filter((cow) => {
      if (!cow.last_insemination_date) return false;
      const inseminationDate = new Date(cow.last_insemination_date);
      return inseminationDate >= thirtyDaysAgo;
    }).length;
    
    const breedDistribution: { [key: string]: number } = {};
    cows.forEach((cow) => {
      if (cow.breed) {
        breedDistribution[cow.breed] = (breedDistribution[cow.breed] || 0) + 1;
      }
    });
    
    const healthStatusDistribution: { [key: string]: number } = {};
    cows.forEach((cow) => {
      if (cow.health_status) {
        healthStatusDistribution[cow.health_status] = (healthStatusDistribution[cow.health_status] || 0) + 1;
      }
    });

    res.json({
      success: true,
      data: {
        totalCows,
        healthyCows,
        sickCows,
        averageMilkYield,
        recentInseminations,
        breedDistribution,
        healthStatusDistribution
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch statistics' });
  }
};

export const getAllCows = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('📝 Fetching all cows...');
    const cows = await CowModel.find().sort({ cow_id: 1 });
    // console.log(`✅ Found ${cows.length} cows`);
    
    const response: ApiResponse<any[]> = {
      success: true,
      message: 'Cows retrieved successfully',
      data: cows
    };
    res.status(200).json(response);
  } catch (error) {
    console.error('❌ Error fetching cows:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch cows' 
    });
  }
};

export const getCowById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { cow_id } = req.query;
    const cow = await CowModel.findOne({ cow_id });
    
    if (!cow) {
      res.status(404).json({ 
        success: false, 
        message: 'Cow not found' 
      });
      return;
    }

    const response: ApiResponse<any> = {
      success: true,
      message: 'Cow retrieved successfully',
      data: cow
    };
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch cow' 
    });
  }
};

// Update the removeCowDetails function
export const removeCowDetails = async (req: Request, res: Response): Promise<void> => {
  try {
    const { cow_id, recordType, recordId } = req.body;
    const existingCow = await CowModel.findOne({ cow_id });

    if (!existingCow) {
      res.status(404).json({
        success: false,
        message: 'Cow not found'
      });
      return;
    }

    // Use proper type casting and null checks
    switch (recordType) {
      case 'insemination':
        if (existingCow.insemination_records) {
          await CowModel.updateOne(
            { cow_id },
            { $pull: { insemination_records: { _id: new Types.ObjectId(recordId) } } }
          );
        }
        break;
      case 'medical':
        if (existingCow.medical_tests) {
          await CowModel.updateOne(
            { cow_id },
            { $pull: { medical_tests: { _id: new Types.ObjectId(recordId) } } }
          );
        }
        break;
      case 'delivery':
        if (existingCow.deliveries) {
          await CowModel.updateOne(
            { cow_id },
            { $pull: { deliveries: { _id: new Types.ObjectId(recordId) } } }
          );
        }
        break;
      case 'timeline':
        if (existingCow.timeline) {
          await CowModel.updateOne(
            { cow_id },
            { $pull: { timeline: { _id: new Types.ObjectId(recordId) } } }
          );
        }
        break;
      default:
        throw new Error('Invalid record type');
    }

    // Fetch the updated document
    const updatedCow = await CowModel.findOne({ cow_id });

    res.status(200).json({
      success: true,
      message: 'Record deleted successfully',
      data: updatedCow
    });
  } catch (error) {
    console.error('Error deleting record:', error);
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Failed to delete record'
    });
  }
};

// Update the addOrUpdateCow function with proper typing
export const addOrUpdateCow = async (req: Request, res: Response): Promise<void> => {
  try {
    const cowData = req.body;
    let existingCow = await CowModel.findOne({ cow_id: cowData.cow_id });

    if (existingCow) {
      // Create update operations object
      const updateOps: any = {};

      // Prepare array updates if they exist
      if (cowData.insemination_records?.length) {
        updateOps.insemination_records = [
          ...existingCow.insemination_records || [],
          ...cowData.insemination_records
        ];
      }

      if (cowData.medical_tests?.length) {
        updateOps.medical_tests = [
          ...existingCow.medical_tests || [],
          ...cowData.medical_tests
        ];
      }

      if (cowData.deliveries?.length) {
        updateOps.deliveries = [
          ...existingCow.deliveries || [],
          ...cowData.deliveries
        ];
      }

      if (cowData.timeline?.length) {
        updateOps.timeline = [
          ...existingCow.timeline || [],
          ...cowData.timeline
        ];
      }

      // Update other fields excluding arrays if they're not being updated
      const fieldsToUpdate = {
        ...cowData,
        insemination_records: updateOps.insemination_records || existingCow.insemination_records,
        medical_tests: updateOps.medical_tests || existingCow.medical_tests,
        deliveries: updateOps.deliveries || existingCow.deliveries,
        timeline: updateOps.timeline || existingCow.timeline
      };

      // Perform the update
      const updatedCow = await CowModel.findOneAndUpdate(
        { cow_id: cowData.cow_id },
        fieldsToUpdate,
        { new: true }
      );
      
      res.status(200).json({
        success: true,
        message: 'Cow updated successfully',
        data: updatedCow
      });
    } else {
      const newCow = new CowModel(cowData);
      const savedCow = await newCow.save();
      
      res.status(201).json({
        success: true,
        message: 'Cow added successfully',
        data: savedCow
      });
    }
  } catch (error) {
    console.error('Error saving cow:', error);
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : 'Failed to save cow'
    });
  }
};
